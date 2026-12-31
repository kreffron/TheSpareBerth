// The only door between Unreal and the story. Messages come out of OnMessage, and answers go back in through Answer.
// The story runs on a thread of its own, because an enemy with a lot to think about can take a tenth of a second or more.
#pragma once
#include "CoreMinimal.h"
#include "Containers/Queue.h"
#include "Containers/Ticker.h"
#include "HAL/Runnable.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "Dom/JsonObject.h"
#include "SpareStory.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FSpareMessage, const FString&, Type, const FString&, Json);
DECLARE_MULTICAST_DELEGATE_TwoParams(FSpareMessageNative, const FString& /*Type*/, const TSharedPtr<FJsonObject>& /*Message*/);

class FSpareWorker;

UCLASS()
class SPAREBERTH_API USpareStory : public UGameInstanceSubsystem
{
	GENERATED_BODY()
public:
	virtual void Initialize(FSubsystemCollectionBase& Collection) override;
	virtual void Deinitialize() override;

	// Start again with a new captain. Hero is JSON: {"name":"Ada","look":"pilot-f","origin":"station","background":"medic","cls":"marshal","path":null}
	UFUNCTION(BlueprintCallable, Category = "Spare Berth") void NewGame(const FString& Hero, int32 Seed = 1);
	// Data is what a "saved" message carried
	UFUNCTION(BlueprintCallable, Category = "Spare Berth") void LoadGame(const FString& Data);
	// Value is JSON, and what goes in it depends on what was asked: see core/PROTOCOL.md
	UFUNCTION(BlueprintCallable, Category = "Spare Berth") void Answer(int32 Reply, const FString& Value);
	UFUNCTION(BlueprintCallable, Category = "Spare Berth") void Choose(int32 Reply, int32 Index) { Answer(Reply, FString::Printf(TEXT("{\"index\":%d}"), Index)); }
	UFUNCTION(BlueprintCallable, Category = "Spare Berth") void GoTo(int32 Reply, const FString& Spot) { Answer(Reply, FString::Printf(TEXT("{\"go\":\"%s\"}"), *Spot)); }

	UPROPERTY(BlueprintAssignable, Category = "Spare Berth") FSpareMessage OnMessage;
	FSpareMessageNative OnMessageNative;

	static FString DataDir();
	static TArray<TSharedPtr<FJsonValue>> LoadRows(const FString& Name);

private:
	bool Deliver(float);
	void Send(const TSharedRef<FJsonObject>& Message);
	TUniquePtr<FSpareWorker> Worker;
	FTSTicker::FDelegateHandle Ticker;
};
