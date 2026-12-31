# The Spare Berth: notes for Claude

A story-driven sci-fi RPG. Kevin directs, and you build. He isn’t a programmer: say what to press and what he should see, in plain words, one step at a time.

- **The browser game** is the real one for now. `README.md` says how it’s put together and tested.
- **The Unreal version** is just starting. Read `unreal/README.md`, `unreal/SpareBerth/CLAUDE.md` and `core/PROTOCOL.md` before you touch it. `.mcp.json` here connects you to the Unreal Editor, which has to be open with the project loaded.

## If Kevin says “set up Unreal”

He has installed Unreal 5.9, Visual Studio, Git and Node, and opened this folder. Do these yourself, checking each one before the next, and stop and explain if one fails. Nothing here has been tried in a real Unreal yet, so expect to fix things.

1. Check what’s installed, free disk space (warn him under 100 GB), and that MSVC 14.50 is there: Unreal 5.9 doesn’t support 14.51.
2. Build and test the story library: step 3 of `unreal/README.md`.
3. Get the models ready: step 4. Ask him where his folder of full-size models is. New ones are called `<who>-50k.glb`.
4. Generate the project files, build the editor target, and fix whatever doesn’t compile. Commit the fixes.
5. Ask him to open `unreal/SpareBerth/SpareBerth.uproject`. Then check that you can see the editor through `unreal-mcp`.
6. Bring in the models: step 6. Then ask him to press Play and tell you what he sees.
7. Write down in `unreal/README.md` what turned out to be true and what didn’t.

Ask before anything that deletes his files, costs money, or accepts a license.
