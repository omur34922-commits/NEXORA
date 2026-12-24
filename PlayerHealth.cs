using UnityEngine;
using System;

namespace NEXORA.Player
{
    public class PlayerHealth : MonoBehaviour
    {
        [SerializeField] float maxHealth = 100f;
        public float CurrentHealth { get; private set; }
        public bool IsEliminated => CurrentHealth <= 0f;
        public event Action<float, float> HealthChanged;
        public event Action Eliminated;

        void Awake() { CurrentHealth = maxHealth; }

        // In online play, call this only after server/State Authority validation.
        public void ApplyValidatedDamage(float amount)
        {
            if (IsEliminated || amount <= 0f) return;
            CurrentHealth = Mathf.Max(0f, CurrentHealth - amount);
            HealthChanged?.Invoke(CurrentHealth, maxHealth);
            if (IsEliminated) Eliminated?.Invoke();
        }

        public void Restore(float amount)
        {
            if (IsEliminated || amount <= 0f) return;
            CurrentHealth = Mathf.Min(maxHealth, CurrentHealth + amount);
            HealthChanged?.Invoke(CurrentHealth, maxHealth);
        }
    }
}
