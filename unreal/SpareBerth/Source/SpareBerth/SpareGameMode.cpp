#include "SpareGameMode.h"
#include "SparePlace.h"
#include "SpareStory.h"
#include "Camera/CameraActor.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/SkyLightComponent.h"
#include "Engine/Canvas.h"
#include "Engine/DirectionalLight.h"
#include "Engine/Engine.h"
#include "Engine/Font.h"
#include "Engine/GameInstance.h"
#include "Engine/SkyLight.h"
#include "Engine/World.h"
#include "GameFramework/PlayerController.h"
#include "GameFramework/SpectatorPawn.h"

ASpareGameMode::ASpareGameMode()
{
	HUDClass = ASpareHUD::StaticClass();
	DefaultPawnClass = ASpectatorPawn::StaticClass();
}

void ASpareHUD::BeginPlay()
{
	Super::BeginPlay();
	UWorld* W = GetWorld();
	Place = W->SpawnActor<ASparePlace>();
	Camera = W->SpawnActor<ACameraActor>();
	ADirectionalLight* Sun = W->SpawnActor<ADirectionalLight>(FVector(0, 0, 1000), FRotator(-55, 40, 0));
	Sun->GetLightComponent()->SetMobility(EComponentMobility::Movable);
	Sun->GetLightComponent()->SetIntensity(3.f);
	ASkyLight* Sky = W->SpawnActor<ASkyLight>();
	Sky->GetLightComponent()->SetMobility(EComponentMobility::Movable);
	if (PlayerOwner) PlayerOwner->SetViewTarget(Camera);
	USpareStory* Story = W->GetGameInstance()->GetSubsystem<USpareStory>();
	Handle = Story->OnMessageNative.AddUObject(this, &ASpareHUD::Hear);
	Story->NewGame(TEXT("{\"name\":\"Ada\",\"look\":\"pilot-f\",\"origin\":\"station\",\"background\":\"medic\",\"cls\":\"marshal\",\"path\":null}"), 1);
}

void ASpareHUD::EndPlay(const EEndPlayReason::Type Why)
{
	if (UGameInstance* G = GetWorld()->GetGameInstance()) if (USpareStory* Story = G->GetSubsystem<USpareStory>()) Story->OnMessageNative.Remove(Handle);
	Super::EndPlay(Why);
}

void ASpareHUD::Say(const FString& Text, const FLinearColor& Color)
{
	Log.Emplace(Text, Color);
	if (Log.Num() > 9) Log.RemoveAt(0);
}

void ASpareHUD::Look()
{
	if (Camera) Camera->SetActorLocationAndRotation(Middle + FVector(0, 1150, 1000), FRotator(-42, -90, 0));
}

void ASpareHUD::Hear(const FString& Type, const TSharedPtr<FJsonObject>& M)
{
	auto Text = [&M](const TCHAR* K) { FString S; M->TryGetStringField(K, S); return S; };
	double Number = 0;
	const bool Asking = M->TryGetNumberField(TEXT("reply"), Number);
	if (Asking) { Reply = static_cast<int32>(Number); Page = 0; Labels.Reset(); Values.Reset(); }

	const TSharedPtr<FJsonObject>* State;
	if (M->TryGetObjectField(TEXT("state"), State)) Place->Stand((*State)->GetArrayField(TEXT("units")));

	if (Type == TEXT("line"))
	{
		const FString Who = Text(TEXT("name"));
		Say(Who.IsEmpty() ? Text(TEXT("text")) : Who + TEXT(":  ") + Text(TEXT("text")), Who.IsEmpty() ? FLinearColor(0.75f, 0.78f, 0.85f) : FLinearColor::White);
		Offer(TEXT("Go on"), TEXT("{}"));
	}
	else if (Type == TEXT("choice"))
	{
		if (!Text(TEXT("text")).IsEmpty()) Say(Text(TEXT("text")), FLinearColor(1.f, 0.8f, 0.45f));
		int32 I = 0;
		for (const TSharedPtr<FJsonValue>& V : M->GetArrayField(TEXT("options")))
		{
			const TSharedPtr<FJsonObject> O = V->AsObject();
			FString Skill;
			double DC = 0;
			O->TryGetStringField(TEXT("skill"), Skill);
			O->TryGetNumberField(TEXT("dc"), DC);
			Offer((Skill.IsEmpty() ? FString() : FString::Printf(TEXT("[%s %d]  "), *Skill, static_cast<int32>(DC))) + O->GetStringField(TEXT("text")), FString::Printf(TEXT("{\"index\":%d}"), I++));
		}
	}
	else if (Type == TEXT("walk"))
	{
		Place->Build(Text(TEXT("place")));
		Middle = Place->Square(M->GetNumberField(TEXT("x")), M->GetNumberField(TEXT("y")));
		Place->Stand(M->GetArrayField(TEXT("people")));
		Look();
		Say(Text(TEXT("name")) + TEXT(".  ") + Text(TEXT("goal")), FLinearColor(0.5f, 0.85f, 1.f));
		for (const TSharedPtr<FJsonValue>& V : M->GetArrayField(TEXT("spots")))
		{
			const TSharedPtr<FJsonObject> S = V->AsObject();
			Offer((S->GetStringField(TEXT("kind")) == TEXT("main") ? TEXT("* ") : TEXT("")) + S->GetStringField(TEXT("label")), FString::Printf(TEXT("{\"go\":\"%s\"}"), *S->GetStringField(TEXT("id"))));
		}
		Offer(TEXT("(Rest)"), TEXT("{\"do\":\"rest\",\"full\":true}"));
	}
	else if (Type == TEXT("travel")) { Place->Build(Text(TEXT("place"))); Middle = Place->Square(M->GetNumberField(TEXT("x")), M->GetNumberField(TEXT("y"))); Look(); }
	else if (Type == TEXT("fight")) Say(TEXT("A fight."), FLinearColor(1.f, 0.4f, 0.35f));
	else if (Type == TEXT("fight-over")) Say(M->GetBoolField(TEXT("won")) ? TEXT("It's over. You're still here.") : TEXT("It's over, and not the way you wanted."), FLinearColor(1.f, 0.4f, 0.35f));
	else if (Type == TEXT("turn"))
	{
		const FString Unit = Text(TEXT("unit"));
		Say(Unit + TEXT("'s turn"), FLinearColor(1.f, 0.6f, 0.5f));
		Offer(TEXT("Let them get on with it"), TEXT("{\"do\":\"auto\"}"));
		for (const TSharedPtr<FJsonValue>& V : M->GetArrayField(TEXT("actions")))
		{
			const TSharedPtr<FJsonObject> A = V->AsObject();
			const FString Id = A->GetStringField(TEXT("id")), Aim = A->GetStringField(TEXT("aim")), Name = A->GetStringField(TEXT("name"));
			if (!A->GetBoolField(TEXT("on"))) continue;
			if (Aim == TEXT("unit"))
				for (const TSharedPtr<FJsonValue>& T : A->GetArrayField(TEXT("targets")))
				{
					const FString On = T->AsObject()->GetStringField(TEXT("unit"));
					double Chance = -1;
					T->AsObject()->TryGetNumberField(TEXT("chance"), Chance);
					Offer(Name + TEXT(" > ") + On + (Chance >= 0 ? FString::Printf(TEXT("  %d%%"), static_cast<int32>(Chance)) : FString()), FString::Printf(TEXT("{\"do\":\"%s\",\"target\":\"%s\"}"), *Id, *On));
				}
			else if (Aim != TEXT("tile")) Offer(Name, FString::Printf(TEXT("{\"do\":\"%s\"}"), *Id));
		}
	}
	else if (Type == TEXT("note") || Type == TEXT("goal")) { if (!Text(TEXT("text")).IsEmpty()) Say(Text(TEXT("text")), FLinearColor(0.55f, 0.9f, 0.6f)); }
	else if (Type == TEXT("fault")) Say(TEXT("FAULT  ") + Text(TEXT("why")).Left(300), FLinearColor::Red);
	else if (Type == TEXT("chart"))
	{
		for (const TSharedPtr<FJsonValue>& V : M->GetArrayField(TEXT("worlds")))
			if (!V->AsObject()->GetBoolField(TEXT("shut"))) Offer(V->AsObject()->GetStringField(TEXT("name")), FString::Printf(TEXT("{\"id\":\"%s\"}"), *V->AsObject()->GetStringField(TEXT("id"))));
		Offer(TEXT("Not yet"), TEXT("{\"id\":null}"));
	}
	else if (Asking) Offer(TEXT("Go on  (") + Type + TEXT(")"), TEXT("{}"));
}

void ASpareHUD::Pick(int32 Index)
{
	if (!Values.IsValidIndex(Index) || Reply == 0) return;
	const FString Value = Values[Index];
	const int32 To = Reply;
	Reply = 0;
	Labels.Reset();
	Values.Reset();
	GetWorld()->GetGameInstance()->GetSubsystem<USpareStory>()->Answer(To, Value);
}

void ASpareHUD::DrawHUD()
{
	Super::DrawHUD();
	if (!Canvas || !PlayerOwner) return;
	UFont* Font = GEngine->GetMediumFont();
	float Y = 30.f;
	auto Put = [&](const FString& Words, const FLinearColor& Color, float X)
	{
		// Wrap by hand: about how many letters fit across the screen
		const int32 Wide = FMath::Max(30, static_cast<int32>((Canvas->ClipX - X - 40.f) / 11.f));
		FString Rest = Words;
		while (!Rest.IsEmpty())
		{
			int32 Cut = Rest.Len();
			if (Cut > Wide) { Cut = Rest.Left(Wide).Find(TEXT(" "), ESearchCase::IgnoreCase, ESearchDir::FromEnd); if (Cut <= 0) Cut = Wide; }
			DrawText(Rest.Left(Cut), Color, X, Y, Font, 1.25f);
			Rest = Rest.Mid(Cut).TrimStart();
			Y += 22.f;
		}
	};
	DrawRect(FLinearColor(0, 0, 0, 0.55f), 15.f, 15.f, Canvas->ClipX - 30.f, 300.f);
	for (const TPair<FString, FLinearColor>& L : Log) Put(L.Key, L.Value, 30.f);
	Y = Canvas->ClipY - 270.f;
	DrawRect(FLinearColor(0, 0, 0, 0.55f), 15.f, Y - 12.f, Canvas->ClipX - 30.f, 260.f);
	const int32 From = Page * 9;
	for (int32 I = From; I < FMath::Min(From + 9, Labels.Num()); ++I) Put(FString::Printf(TEXT("%d  %s"), I - From + 1, *Labels[I]), FLinearColor(0.6f, 0.9f, 1.f), 30.f);
	if (Labels.Num() > 9) Put(TEXT("Tab  more"), FLinearColor(0.6f, 0.6f, 0.7f), 30.f);

	static const FKey Keys[] = { EKeys::One, EKeys::Two, EKeys::Three, EKeys::Four, EKeys::Five, EKeys::Six, EKeys::Seven, EKeys::Eight, EKeys::Nine };
	if (PlayerOwner->WasInputKeyJustPressed(EKeys::Tab)) Page = (Page + 1) * 9 < Labels.Num() ? Page + 1 : 0;
	else if (Labels.Num() == 1 && PlayerOwner->WasInputKeyJustPressed(EKeys::SpaceBar)) Pick(0);
	else for (int32 I = 0; I < 9; ++I) if (PlayerOwner->WasInputKeyJustPressed(Keys[I])) { Pick(From + I); break; }
}
