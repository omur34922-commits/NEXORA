UNITY SCENE & PREFAB CHECKLIST
===============================

Scene: MainMenu
- Canvas + Login/Register UI (Firebase Unity SDK integration required)
- Play button -> start/join Fusion session
- Settings and profile panels

Scene: BattleArena
- NetworkRunner object with NetworkRunner component
- Network player prefab:
  - NetworkObject
  - NetworkPlayerController
  - CharacterController
  - PlayerHealth
  - Camera rig (local player only)
- Weapon prefab with WeaponController
- SafeZone object with SafeZoneController
- MatchManager object with MatchManager
- Ground, cover, spawn points, lighting, navigation/AI as needed

Fusion setup:
- Import Photon Fusion SDK from Photon Dashboard.
- Configure Fusion App ID in Fusion settings.
- Add NetworkObject to player prefab and register prefab in NetworkProjectConfig.
- Implement a proper INetworkRunnerCallbacks handler and session flow.
- Spawn player objects from the host/server using Runner.Spawn.
- Set player prefab in NetworkRunner's NetworkConfig/PrefabTable as required by your Fusion version.
- Test with multiple Editor instances or separate devices.

Security:
- Never trust client-reported damage, kills, currency, inventory or admin role.
- Validate hits, fire rate, movement and rewards on State Authority/server.
- Admin API must verify Firebase ID token and custom admin claim server-side.
