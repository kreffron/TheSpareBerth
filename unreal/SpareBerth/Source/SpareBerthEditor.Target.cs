using UnrealBuildTool;
public class SpareBerthEditorTarget : TargetRules
{
	public SpareBerthEditorTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Editor;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("SpareBerth");
	}
}
