using UnityEngine;
public class RuntimeBootstrap:MonoBehaviour{
 void Start(){
  MobileControls.Build();
  if(!Camera.main){var cam=new GameObject("Main Camera");cam.tag="MainCamera";cam.AddComponent<Camera>();}
 }
}
