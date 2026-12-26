using UnityEngine;
public class PlayerHealth:MonoBehaviour{
 public float maxHealth=100; public float health=100;
 public void TakeDamage(float amount){health=Mathf.Max(0,health-amount); if(health<=0) Debug.Log("NEXORA: Training player down.");}
}
