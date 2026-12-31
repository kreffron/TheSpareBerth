// One place, laid out the way the browser game lays it out: the shell of it, every model where it stands, and whoever's there.
// A model that hasn't been imported yet is left out, and cover without a model is a plain block, so a place can be walked through from the first day.
#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Dom/JsonObject.h"
#include "SparePlace.generated.h"

class UStaticMesh;
class USceneComponent;

UCLASS()
class SPAREBERTH_API ASparePlace : public AActor
{
	GENERATED_BODY()
public:
	ASparePlace();
	UFUNCTION(BlueprintCallable, Category = "Spare Berth") bool Build(const FString& Id);
	// Middle of a square of the grid, on the floor. A square is 1.5 m
	UFUNCTION(BlueprintPure, Category = "Spare Berth") FVector Square(double X, double Y) const;
	// People, wherever a message says they are. Each needs id, x, y, and may have side
	void Stand(const TArray<TSharedPtr<FJsonValue>>& People);
	FString Current;

	// The browser's space is right-handed, in meters, with Y up. Unreal's is left-handed, in centimeters, with Z up. This matches what Unreal does to a .glb when it imports it.
	static FVector Point(double X, double Y, double Z) { return FVector(X, Z, Y) * 100.0; }
	static FQuat Turn(double X, double Y, double Z, double W) { return FQuat(-X, -Z, -Y, W); }

private:
	void Block(UStaticMesh* Mesh, const FTransform& At, const FLinearColor& Color);
	int32 Width = 0, Depth = 0;
	TArray<TArray<double>> Heights;
	TArray<FString> Walk;
	UPROPERTY() TObjectPtr<USceneComponent> Root;
	UPROPERTY() TArray<TObjectPtr<USceneComponent>> Made;
	UPROPERTY() TMap<FString, TObjectPtr<USceneComponent>> Figures;
};
