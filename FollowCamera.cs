using UnityEngine;

namespace Nexora
{
    public class FollowCamera : MonoBehaviour
    {
        public Transform target;
        public Vector3 offset = new Vector3(0, 3, -5);
        private void LateUpdate()
        {
            if (!target) return;
            transform.position = target.position + target.TransformDirection(offset);
            transform.LookAt(target.position + Vector3.up * 1.2f);
        }
    }
}