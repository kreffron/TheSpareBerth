#include "SparePlace.h"
#include "SpareStory.h"
#include "Components/HierarchicalInstancedStaticMeshComponent.h"
#include "Components/PointLightComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Components/TextRenderComponent.h"
#include "Engine/StaticMesh.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Misc/FileHelper.h"
#include "Serialization/JsonReader.h"
#include "Serialization/JsonSerializer.h"

ASparePlace::ASparePlace()
{
	Root = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	RootComponent = Root;
}

FVector ASparePlace::Square(double X, double Y) const
{
	const int32 I = FMath::RoundToInt32(X), J = FMath::RoundToInt32(Y);
	const double Up = Heights.IsValidIndex(J) && Heights[J].IsValidIndex(I) ? Heights[J][I] : 0.0;
	return Point((X - Width / 2.0 + 0.5) * 1.5, Up, (Y - Depth / 2.0 + 0.5) * 1.5);
}

void ASparePlace::Block(UStaticMesh* Mesh, const FTransform& At, const FLinearColor& Color)
{
	UStaticMeshComponent* C = NewObject<UStaticMeshComponent>(this);
	C->SetupAttachment(Root);
	C->SetStaticMesh(Mesh);
	C->SetRelativeTransform(At);
	C->RegisterComponent();
	if (UMaterialInterface* Base = LoadObject<UMaterialInterface>(nullptr, TEXT("/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial")))
	{
		UMaterialInstanceDynamic* M = UMaterialInstanceDynamic::Create(Base, this);
		M->SetVectorParameterValue(TEXT("Color"), Color);
		C->SetMaterial(0, M);
	}
	Made.Add(C);
}

bool ASparePlace::Build(const FString& Id)
{
	if (Id == Current) return true;
	for (USceneComponent* C : Made) if (C) C->DestroyComponent();
	Made.Reset();
	for (const TPair<FString, TObjectPtr<USceneComponent>>& F : Figures) if (F.Value) { TArray<USceneComponent*> Kids; F.Value->GetChildrenComponents(true, Kids); for (USceneComponent* K : Kids) K->DestroyComponent(); F.Value->DestroyComponent(); }
	Figures.Reset();
	Heights.Reset();
	Walk.Reset();

	TSharedPtr<FJsonObject> Row;
	for (const TSharedPtr<FJsonValue>& V : USpareStory::LoadRows(TEXT("places"))) if (V->AsObject()->GetStringField(TEXT("Name")) == Id) Row = V->AsObject();
	if (!Row) return false;
	Current = Id;
	Width = Row->GetIntegerField(TEXT("width"));
	Depth = Row->GetIntegerField(TEXT("depth"));
	for (const TSharedPtr<FJsonValue>& V : Row->GetArrayField(TEXT("walk"))) Walk.Add(V->AsString());
	const TArray<TSharedPtr<FJsonValue>>* Up;
	if (Row->TryGetArrayField(TEXT("height"), Up)) for (const TSharedPtr<FJsonValue>& R : *Up) { TArray<double>& L = Heights.AddDefaulted_GetRef(); for (const TSharedPtr<FJsonValue>& H : R->AsArray()) L.Add(H->AsNumber()); }

	UStaticMesh* Cube = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cube.Cube"));
	UStaticMesh* Shell = LoadObject<UStaticMesh>(nullptr, *FString::Printf(TEXT("/Game/Models/Shells/%s.%s"), *Id, *Id));
	if (Shell) { UStaticMeshComponent* C = NewObject<UStaticMeshComponent>(this); C->SetupAttachment(Root); C->SetStaticMesh(Shell); C->RegisterComponent(); Made.Add(C); }
	else
	{
		// No walls or floor yet: a slab for every square, and a block for whatever stops you
		for (int32 Y = 0; Y < Depth; ++Y) for (int32 X = 0; X < Width; ++X)
		{
			const TCHAR K = Walk[Y][X];
			const double High = K == TEXT('2') ? 2.4 : 0.1;
			Block(Cube, FTransform(FQuat::Identity, Square(X, Y) + FVector(0, 0, High * 50.0 - 10.0), FVector(1.48, 1.48, High)), K == TEXT('2') ? FLinearColor(0.12f, 0.13f, 0.17f) : FLinearColor(0.25f, 0.26f, 0.3f));
		}
	}

	int32 Found = 0, Missing = 0;
	FString Text;
	TSharedPtr<FJsonObject> All;
	if (FFileHelper::LoadFileToString(Text, *(USpareStory::DataDir() / TEXT("placements.json"))) && FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Text), All) && All)
	{
		const TSharedPtr<FJsonObject>* Places;
		const TSharedPtr<FJsonObject>* Here;
		if (All->TryGetObjectField(TEXT("places"), Places) && (*Places)->TryGetObjectField(Id, Here))
		{
			for (const auto& P : (*Here)->GetObjectField(TEXT("pieces"))->Values)
			{
				FString Kit, Piece;
				FString(*P.Key).Split(TEXT("/"), &Kit, &Piece);
				UStaticMesh* Mesh = LoadObject<UStaticMesh>(nullptr, *FString::Printf(TEXT("/Game/Models/%s/%s.%s"), *Kit, *Piece, *Piece), nullptr, LOAD_NoWarn | LOAD_Quiet);
				if (!Mesh) { ++Missing; continue; }
				++Found;
				UHierarchicalInstancedStaticMeshComponent* C = NewObject<UHierarchicalInstancedStaticMeshComponent>(this);
				C->SetupAttachment(Root);
				C->SetStaticMesh(Mesh);
				C->RegisterComponent();
				for (const TSharedPtr<FJsonValue>& V : P.Value->AsArray())
				{
					const TArray<TSharedPtr<FJsonValue>>& N = V->AsArray();
					auto At = [&N](int32 I) { return N[I]->AsNumber(); };
					C->AddInstance(FTransform(Turn(At(3), At(4), At(5), At(6)), Point(At(0), At(1), At(2)), FVector(At(7), At(9), At(8))));
				}
				Made.Add(C);
			}
			for (const TSharedPtr<FJsonValue>& V : (*Here)->GetArrayField(TEXT("lights")))
			{
				const TSharedPtr<FJsonObject> L = V->AsObject();
				if (L->GetStringField(TEXT("type")) != TEXT("Point")) continue;
				const TArray<TSharedPtr<FJsonValue>>& P = L->GetArrayField(TEXT("at"));
				UPointLightComponent* C = NewObject<UPointLightComponent>(this);
				C->SetupAttachment(Root);
				C->SetRelativeLocation(Point(P[0]->AsNumber(), P[1]->AsNumber(), P[2]->AsNumber()));
				C->SetIntensityUnits(ELightUnits::Candelas);
				C->SetIntensity(L->GetNumberField(TEXT("power")));
				C->SetLightColor(FLinearColor(FColor::FromHex(L->GetStringField(TEXT("color")))));
				C->SetAttenuationRadius(FMath::Max(300.0, L->GetNumberField(TEXT("range")) * 100.0));
				C->SetCastShadows(false);
				C->RegisterComponent();
				Made.Add(C);
			}
		}
	}
	UE_LOG(LogTemp, Display, TEXT("%s: %d kinds of model found, %d not imported yet"), *Id, Found, Missing);
	return true;
}

void ASparePlace::Stand(const TArray<TSharedPtr<FJsonValue>>& People)
{
	UStaticMesh* Peg = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
	TSet<FString> Seen;
	for (const TSharedPtr<FJsonValue>& V : People)
	{
		const TSharedPtr<FJsonObject> P = V->AsObject();
		const FString Id = P->GetStringField(TEXT("id"));
		bool Dead = false;
		P->TryGetBoolField(TEXT("dead"), Dead);
		if (Dead) continue;
		Seen.Add(Id);
		TObjectPtr<USceneComponent>& F = Figures.FindOrAdd(Id);
		if (!F)
		{
			UStaticMeshComponent* C = NewObject<UStaticMeshComponent>(this);
			C->SetupAttachment(Root);
			C->SetStaticMesh(Peg);
			C->SetRelativeScale3D(FVector(0.5, 0.5, 1.75));
			C->RegisterComponent();
			UTextRenderComponent* T = NewObject<UTextRenderComponent>(this);
			T->SetupAttachment(C);
			T->SetText(FText::FromString(P->HasField(TEXT("name")) ? P->GetStringField(TEXT("name")) : Id));
			T->SetHorizontalAlignment(EHTA_Center);
			T->SetWorldSize(28.f);
			T->SetUsingAbsoluteScale(true);
			T->SetUsingAbsoluteRotation(true);
			T->SetRelativeLocation(FVector(0, 0, 70));
			T->SetWorldRotation(FRotator(35, 90, 0));
			T->RegisterComponent();
			F = C;
		}
		F->SetRelativeLocation(Square(P->GetNumberField(TEXT("x")), P->GetNumberField(TEXT("y"))) + FVector(0, 0, 87.5));
	}
	for (auto It = Figures.CreateIterator(); It; ++It)
		if (!Seen.Contains(It.Key())) { if (It.Value()) { TArray<USceneComponent*> Kids; It.Value()->GetChildrenComponents(true, Kids); for (USceneComponent* K : Kids) K->DestroyComponent(); It.Value()->DestroyComponent(); } It.RemoveCurrent(); }
}
