using UnityEngine;

namespace NEXORA.Player
{
    public class WeaponController : MonoBehaviour
    {
        [SerializeField] Camera aimCamera;
        [SerializeField] float damage = 20f;
        [SerializeField] float range = 150f;
        [SerializeField] float shotsPerSecond = 5f;
        [SerializeField] LayerMask hitMask = ~0;
        float nextShotTime;

        void Update()
        {
            if (Input.GetButton("Fire1") && Time.time >= nextShotTime)
            {
                nextShotTime = Time.time + 1f / Mathf.Max(0.1f, shotsPerSecond);
                FireLocalPrototype();
            }
        }

        void FireLocalPrototype()
        {
            if (!aimCamera) return;
            if (Physics.Raycast(aimCamera.transform.position, aimCamera.transform.forward,
                out RaycastHit hit, range, hitMask))
            {
                var health = hit.collider.GetComponentInParent<PlayerHealth>();
                if (health) health.ApplyValidatedDamage(damage);
            }
        }
    }
}
