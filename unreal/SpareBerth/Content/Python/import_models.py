"""Brings the plain models into the project. In the editor: Tools > Execute Python Script, or in the Python box:
    import import_models; import_models.run()
Everything in Import/ goes to /Game/Models/<folder>/<name>, and the shells in unreal/Shells go to /Game/Models/Shells.
Written for Unreal 5.9 without having Unreal to try it in, so read the log the first time."""
import os
import unreal

PROJECT = unreal.Paths.convert_relative_path_to_full(unreal.Paths.project_dir())


def options(skeletal):
    """One mesh to a file. If these names have moved in your version, the plain import still works; only the shells come in as separate parts."""
    try:
        pipe = unreal.InterchangeGenericAssetsPipeline()
        pipe.mesh_pipeline.set_editor_property("combine_static_meshes", not skeletal)
        stack = unreal.InterchangePipelineStackOverride()
        stack.add_pipeline(pipe)
        return stack
    except Exception as e:
        unreal.log_warning("Using the default import settings: %s" % e)
        return None


def bring(path, folder, skeletal=False):
    name = os.path.splitext(os.path.basename(path))[0]
    want = "%s/%s" % (folder, name)
    if unreal.EditorAssetLibrary.does_asset_exist(want):
        return False
    task = unreal.AssetImportTask()
    for k, v in dict(filename=path, destination_path=folder, destination_name=name, automated=True, save=True, replace_existing=True).items():
        task.set_editor_property(k, v)
    o = options(skeletal)
    if o:
        task.set_editor_property("options", o)
    unreal.AssetToolsHelpers.get_asset_tools().import_asset_tasks([task])
    kind = unreal.SkeletalMesh if skeletal else unreal.StaticMesh
    made = [a for a in (task.get_objects() or []) if isinstance(a, kind)]
    if not made:
        unreal.log_error("Nothing came in from " + path)
        return False
    if made[0].get_path_name().split(".")[0] != want:
        unreal.EditorAssetLibrary.rename_loaded_asset(made[0], want)
    return True


def run():
    jobs = []
    for root in (os.path.join(PROJECT, "Import"), os.path.normpath(os.path.join(PROJECT, "..", "Shells"))):
        for here, _, files in os.walk(root):
            for f in sorted(files):
                if f.lower().endswith(".glb"):
                    folder = "Shells" if os.path.basename(root) == "Shells" else os.path.relpath(here, root).replace(os.sep, "/")
                    jobs.append((os.path.join(here, f), "/Game/Models/" + folder, folder == "People"))
    done = 0
    with unreal.ScopedSlowTask(len(jobs), "Bringing in models") as slow:
        slow.make_dialog(True)
        for path, folder, skeletal in jobs:
            if slow.should_cancel():
                break
            slow.enter_progress_frame(1, os.path.basename(path))
            done += bool(bring(path, folder, skeletal))
    unreal.log("Brought in %d of %d" % (done, len(jobs)))
