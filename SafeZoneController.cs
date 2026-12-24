using UnityEngine;

namespace NEXORA.Core
{
    public class SafeZoneController : MonoBehaviour
    {
        [SerializeField] Transform zoneVisual;
        [SerializeField] float startRadius = 250f;
        [SerializeField] float endRadius = 20f;
        [SerializeField] float shrinkDuration = 600f;
        [SerializeField] float outsideDamagePerSecond = 2f;
        float elapsed;
        public float CurrentRadius { get; private set; }

        void Update()
        {
            elapsed += Time.deltaTime;
            float t = Mathf.Clamp01(elapsed / Mathf.Max(1f, shrinkDuration));
            CurrentRadius = Mathf.Lerp(startRadius, endRadius, t);
            if (zoneVisual) zoneVisual.localScale = new Vector3(CurrentRadius * 2f, 1f, CurrentRadius * 2f);
            // Prototype only: server-authoritative zone damage must be implemented for multiplayer.
        }

        public bool IsInside(Vector3 worldPosition)
        {
            Vector2 a = new Vector2(transform.position.x, transform.position.z);
            Vector2 b = new Vector2(worldPosition.x, worldPosition.z);
            return Vector2.Distance(a, b) <= CurrentRadius;
        }

        public float GetOutsideDamage(Vector3 position)
            => IsInside(position) ? 0f : outsideDamagePerSecond * Time.deltaTime;
    }
}
