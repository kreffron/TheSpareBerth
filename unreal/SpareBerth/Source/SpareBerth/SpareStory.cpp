#include "SpareStory.h"
#include "HAL/Event.h"
#include "HAL/PlatformProcess.h"
#include "HAL/RunnableThread.h"
#include "HAL/ThreadSafeBool.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "Serialization/JsonReader.h"
#include "Serialization/JsonSerializer.h"
#include "Serialization/JsonWriter.h"
#include "spare_core.h"

DEFINE_LOG_CATEGORY_STATIC(LogSpare, Log, All);

class FSpareWorker : public FRunnable
{
public:
	TQueue<FString> In, Out;

	FSpareWorker() : Wake(FPlatformProcess::GetSynchEventFromPool(false)) { Thread = FRunnableThread::Create(this, TEXT("SpareBerthStory"), 8 * 1024 * 1024); }
	virtual ~FSpareWorker() override
	{
		Stopping = true;
		Wake->Trigger();
		if (Thread) { Thread->WaitForCompletion(); delete Thread; }
		FPlatformProcess::ReturnSynchEventToPool(Wake);
	}
	void Post(const FString& Text) { In.Enqueue(Text); Wake->Trigger(); }

	virtual uint32 Run() override
	{
		FString Script;
		const FString File = FPaths::ProjectContentDir() / TEXT("Core/spareberth.js");
		if (!FFileHelper::LoadFileToString(Script, *File)) { Complain(TEXT("Can't read ") + File); return 1; }
		const FTCHARToUTF8 Bytes(*Script);
		char Why[4096] = "";
		SpareCore* Core = spare_open(Bytes.Get(), Bytes.Length(), Why, sizeof(Why));
		if (!Core) { Complain(UTF8_TO_TCHAR(Why)); return 1; }
		while (!Stopping)
		{
			FString Text;
			while (!Stopping && In.Dequeue(Text))
			{
				if (!spare_send(Core, TCHAR_TO_UTF8(*Text))) Complain(UTF8_TO_TCHAR(spare_error(Core)));
				while (const char* Message = spare_next(Core)) Out.Enqueue(FString(UTF8_TO_TCHAR(Message)));
			}
			Wake->Wait(100);
		}
		spare_close(Core);
		return 0;
	}

private:
	void Complain(const FString& Why)
	{
		UE_LOG(LogSpare, Error, TEXT("%s"), *Why);
		const TSharedRef<FJsonObject> M = MakeShared<FJsonObject>();
		M->SetStringField(TEXT("t"), TEXT("fault"));
		M->SetStringField(TEXT("at"), TEXT("core"));
		M->SetStringField(TEXT("why"), Why);
		FString Text;
		FJsonSerializer::Serialize(M, TJsonWriterFactory<>::Create(&Text));
		Out.Enqueue(Text);
	}
	FEvent* Wake;
	FRunnableThread* Thread = nullptr;
	FThreadSafeBool Stopping = false;
};

void USpareStory::Initialize(FSubsystemCollectionBase& Collection)
{
	Super::Initialize(Collection);
	Worker = MakeUnique<FSpareWorker>();
	Ticker = FTSTicker::GetCoreTicker().AddTicker(FTickerDelegate::CreateUObject(this, &USpareStory::Deliver));
}

void USpareStory::Deinitialize()
{
	FTSTicker::GetCoreTicker().RemoveTicker(Ticker);
	Worker.Reset();
	Super::Deinitialize();
}

bool USpareStory::Deliver(float)
{
	FString Text;
	// Answers given while we're in here go to the story and come back on a later pass, so this can't go round for ever
	for (int32 N = 0; N < 200 && Worker && Worker->Out.Dequeue(Text); ++N)
	{
		TSharedPtr<FJsonObject> Message;
		if (!FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Text), Message) || !Message) { UE_LOG(LogSpare, Error, TEXT("Not JSON: %s"), *Text.Left(200)); continue; }
		const FString Type = Message->GetStringField(TEXT("t"));
		if (Type == TEXT("fault")) UE_LOG(LogSpare, Error, TEXT("%s"), *Text.Left(2000));
		OnMessageNative.Broadcast(Type, Message);
		OnMessage.Broadcast(Type, Text);
	}
	return true;
}

void USpareStory::Send(const TSharedRef<FJsonObject>& Message)
{
	FString Text;
	FJsonSerializer::Serialize(Message, TJsonWriterFactory<>::Create(&Text));
	if (Worker) Worker->Post(Text);
}

void USpareStory::NewGame(const FString& Hero, int32 Seed)
{
	TSharedPtr<FJsonObject> H;
	if (!FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Hero), H) || !H) { UE_LOG(LogSpare, Error, TEXT("That hero isn't JSON")); return; }
	const TSharedRef<FJsonObject> M = MakeShared<FJsonObject>();
	M->SetStringField(TEXT("t"), TEXT("begin"));
	M->SetNumberField(TEXT("seed"), Seed);
	M->SetObjectField(TEXT("hero"), H);
	Send(M);
}

void USpareStory::LoadGame(const FString& Data)
{
	const TSharedRef<FJsonObject> M = MakeShared<FJsonObject>();
	M->SetStringField(TEXT("t"), TEXT("load"));
	M->SetStringField(TEXT("data"), Data);
	Send(M);
}

void USpareStory::Answer(int32 Reply, const FString& Value)
{
	TSharedPtr<FJsonObject> V;
	if (!FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Value), V) || !V) V = MakeShared<FJsonObject>();
	const TSharedRef<FJsonObject> M = MakeShared<FJsonObject>();
	M->SetStringField(TEXT("t"), TEXT("answer"));
	M->SetNumberField(TEXT("reply"), Reply);
	M->SetObjectField(TEXT("value"), V);
	Send(M);
}

FString USpareStory::DataDir() { return FPaths::ProjectContentDir() / TEXT("Data"); }

TArray<TSharedPtr<FJsonValue>> USpareStory::LoadRows(const FString& Name)
{
	FString Text;
	TArray<TSharedPtr<FJsonValue>> Rows;
	if (FFileHelper::LoadFileToString(Text, *(DataDir() / (Name + TEXT(".json"))))) FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Text), Rows);
	return Rows;
}
