// The plainest possible way to play: words on the screen, number keys, and pegs on a floor. It proves the story runs inside Unreal before anything pretty is built.
#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "GameFramework/HUD.h"
#include "Dom/JsonObject.h"
#include "SpareGameMode.generated.h"

class ASparePlace;

UCLASS()
class SPAREBERTH_API ASpareGameMode : public AGameModeBase
{
	GENERATED_BODY()
public:
	ASpareGameMode();
};

UCLASS()
class SPAREBERTH_API ASpareHUD : public AHUD
{
	GENERATED_BODY()
public:
	virtual void BeginPlay() override;
	virtual void EndPlay(const EEndPlayReason::Type Why) override;
	virtual void DrawHUD() override;

private:
	void Hear(const FString& Type, const TSharedPtr<FJsonObject>& Message);
	void Pick(int32 Index);
	void Say(const FString& Text, const FLinearColor& Color = FLinearColor::White);
	void Offer(const FString& Label, const FString& Value) { Labels.Add(Label); Values.Add(Value); }
	void Look();

	UPROPERTY() TObjectPtr<ASparePlace> Place;
	UPROPERTY() TObjectPtr<AActor> Camera;
	TArray<TPair<FString, FLinearColor>> Log;
	TArray<FString> Labels, Values;
	int32 Reply = 0, Page = 0;
	FVector Middle = FVector::ZeroVector;
	FDelegateHandle Handle;
};
