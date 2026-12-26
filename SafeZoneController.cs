using UnityEngine;
public class SafeZoneController:MonoBehaviour{
 public Transform zoneVisual; public float startRadius=45,endRadius=8,duration=180;
 float elapsed;
 void Update(){elapsed+=Time.deltaTime;float r=Mathf.Lerp(startRadius,endRadius,Mathf.Clamp01(elapsed/duration));if(zoneVisual)zoneVisual.localScale=new Vector3(r*2,.1f,r*2);}
}
