Photon Fusion integration notes
================================
This source references Photon Fusion types and will not compile until the Fusion SDK
is imported into the Unity project. Fusion APIs and setup differ by SDK version.
This is an integration starter, not a complete networking implementation.

Required next work:
- Add NetworkRunner and callbacks/session lifecycle.
- Register player NetworkPrefab.
- Capture local input via INetworkRunnerCallbacks.OnInput.
- Spawn/despawn players from State Authority.
- Move all combat, health, safe-zone and match decisions to State Authority.
- Add lag compensation/hit validation and disconnect handling.
