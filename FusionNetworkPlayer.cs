// Requires Photon Fusion SDK. Import Fusion before compiling this file.
using Fusion;
using UnityEngine;

namespace NEXORA.Network
{
    [RequireComponent(typeof(CharacterController))]
    public class FusionNetworkPlayer : NetworkBehaviour
    {
        [Networked] public float Health { get; set; } = 100f;
        [SerializeField] float moveSpeed = 4.5f;
        CharacterController controller;

        public override void Spawned()
        {
            controller = GetComponent<CharacterController>();
        }

        public override void FixedUpdateNetwork()
        {
            if (!GetInput(out NetworkInputData input)) return;

            Vector3 direction = new Vector3(input.Move.x, 0, input.Move.y);
            if (direction.sqrMagnitude > 1f) direction.Normalize();

            if (Object.HasStateAuthority && controller)
                controller.Move(direction * moveSpeed * Runner.DeltaTime);
        }

        // Call from server-authoritative combat logic only.
        public void ApplyServerDamage(float amount)
        {
            if (!Object.HasStateAuthority || amount <= 0f) return;
            Health = Mathf.Max(0f, Health - amount);
        }
    }

    public struct NetworkInputData : INetworkInput
    {
        public Vector2 Move;
    }
}
