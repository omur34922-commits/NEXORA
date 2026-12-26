using UnityEngine;
public class WeaponController:MonoBehaviour{
 public Camera aimCamera; public float range=120f, damage=25f, fireRate=.22f; float nextShot;
 void Update(){
 bool fire=MobileControls.Fire;
#if UNITY_EDITOR || UNITY_STANDALONE
 fire|=Input.GetButton("Fire1");
#endif
 if(fire&&Time.time>=nextShot){nextShot=Time.time+fireRate; Shoot();}
 }
 void Shoot(){if(!aimCamera)aimCamera=Camera.main; if(!aimCamera)return;
 RaycastHit hit;if(Physics.Raycast(aimCamera.transform.position,aimCamera.transform.forward,out hit,range)){
 var h=hit.collider.GetComponentInParent<PlayerHealth>(); if(h)h.TakeDamage(damage);
 Debug.DrawLine(aimCamera.transform.position,hit.point,Color.red,1f);
 }}
}
