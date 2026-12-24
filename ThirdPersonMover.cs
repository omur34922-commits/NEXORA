using UnityEngine;

namespace Nexora
{
    [RequireComponent(typeof(CharacterController))]
    public class ThirdPersonMover : MonoBehaviour
    {
        public float moveSpeed = 5f;
        public float gravity = -20f;
        private CharacterController controller;
        private Vector3 velocity;

        private void Awake() { controller = GetComponent<CharacterController>(); }

        private void Update()
        {
            float x = Input.GetAxis("Horizontal");
            float z = Input.GetAxis("Vertical");
            Vector3 move = transform.right * x + transform.forward * z;
            controller.Move(move * moveSpeed * Time.deltaTime);

            if (move.sqrMagnitude > .01f)
                transform.forward = Vector3.Slerp(transform.forward, move.normalized, 12f * Time.deltaTime);

            if (controller.isGrounded && velocity.y < 0) velocity.y = -2f;
            velocity.y += gravity * Time.deltaTime;
            controller.Move(velocity * Time.deltaTime);
        }
    }
}