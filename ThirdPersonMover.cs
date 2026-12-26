using UnityEngine;
[RequireComponent(typeof(CharacterController))]
public class ThirdPersonMover : MonoBehaviour {
    public float moveSpeed=5f, gravity=-20f;
    CharacterController cc; float vertical;
    void Awake(){cc=GetComponent<CharacterController>();}
    void Update(){
        Vector2 input=MobileControls.Move;
#if UNITY_EDITOR || UNITY_STANDALONE
        if(input.sqrMagnitude<0.01f) input=new Vector2(Input.GetAxisRaw("Horizontal"),Input.GetAxisRaw("Vertical"));
#endif
        Vector3 move=Camera.main ? Camera.main.transform.forward*input.y+Camera.main.transform.right*input.x : new Vector3(input.x,0,input.y);
        move.y=0; if(move.sqrMagnitude>1)move.Normalize();
        if(move.sqrMagnitude>.01f) transform.rotation=Quaternion.Slerp(transform.rotation,Quaternion.LookRotation(move),12f*Time.deltaTime);
        if(cc.isGrounded&&vertical<0)vertical=-2f; vertical+=gravity*Time.deltaTime;
        cc.Move((move*moveSpeed+Vector3.up*vertical)*Time.deltaTime);
    }
}
