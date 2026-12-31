using System.IO;
using UnrealBuildTool;
public class SpareBerth : ModuleRules
{
	public SpareBerth(ReadOnlyTargetRules Target) : base(Target)
	{
		PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
		PublicDependencyModuleNames.AddRange(new string[] { "Core", "CoreUObject", "Engine", "InputCore", "Json" });

		// The story and rules. Build this first: unreal/README.md, step 3
		string Lib = Path.Combine(ModuleDirectory, "..", "..", "ThirdParty", "SpareCore");
		string File = Target.Platform == UnrealTargetPlatform.Win64 ? Path.Combine(Lib, "lib", "Win64", "SpareCore.lib")
			: Target.Platform == UnrealTargetPlatform.Mac ? Path.Combine(Lib, "lib", "Mac", "libSpareCore.a")
			: Path.Combine(Lib, "lib", "Linux", "libSpareCore.a");
		if (!System.IO.File.Exists(File)) throw new BuildException("Build the story library first (unreal/README.md, step 3). Missing: " + File);
		PublicIncludePaths.Add(Path.Combine(Lib, "include"));
		PublicAdditionalLibraries.Add(File);
	}
}
