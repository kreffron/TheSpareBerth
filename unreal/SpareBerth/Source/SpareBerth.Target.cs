using UnrealBuildTool;
public class SpareBerthTarget : TargetRules
{
	public SpareBerthTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Game;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("SpareBerth");
	}
}
