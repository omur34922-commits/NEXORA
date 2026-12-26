using UnityEngine;
public class FollowCamera:MonoBehaviour{
 public Transform target; public Vector3 offset=new Vector3(0,3.2f,-5.5f); public float sensitivity=2f;
 float yaw;
 void LateUpdate(){if(!target)return; yaw+=MobileControls.Look.x*sensitivity; Quaternion rot=Quaternion.Euler(12f,yaw,0); transform.position=target.position+rot*offset; transform.LookAt(target.position+Vector3.up*1.5f);}
}
