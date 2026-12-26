using UnityEngine; using UnityEngine.EventSystems; using UnityEngine.UI;
public class MobileControls:MonoBehaviour{
 public static Vector2 Move,Look; public static bool Fire;
 public static void Build(){
 if(Object.FindObjectOfType<MobileControls>())return;
 var host=new GameObject("MobileControls"); host.AddComponent<MobileControls>();
 var canvas= new GameObject("Mobile HUD",typeof(Canvas),typeof(CanvasScaler),typeof(GraphicRaycaster));
 var c=canvas.GetComponent<Canvas>(); c.renderMode=RenderMode.ScreenSpaceOverlay;
 canvas.GetComponent<CanvasScaler>().uiScaleMode=CanvasScaler.ScaleMode.ScaleWithScreenSize;
 var es=Object.FindObjectOfType<EventSystem>(); if(!es)new GameObject("EventSystem",typeof(EventSystem),typeof(StandaloneInputModule));
 MakePad(canvas.transform,"MOVE",new Vector2(.13f,.18f),false);
 MakePad(canvas.transform,"LOOK",new Vector2(.82f,.18f),true);
 var b=MakeButton(canvas.transform,"FIRE",new Vector2(.88f,.42f)); b.gameObject.AddComponent<FireHold>();
 }
 static RectTransform MakeButton(Transform p,string label,Vector2 pos){
 var go=new GameObject(label,typeof(RectTransform),typeof(Image),typeof(Button));go.transform.SetParent(p,false);
 var r=go.GetComponent<RectTransform>();r.anchorMin=pos;r.anchorMax=pos;r.sizeDelta=new Vector2(100,100);
 go.GetComponent<Image>().color=new Color(0.8f,0.18f,0.12f,.75f);
 var t=new GameObject("Label",typeof(RectTransform),typeof(Text)).GetComponent<Text>();t.transform.SetParent(go.transform,false);t.text=label;t.alignment=TextAnchor.MiddleCenter;t.color=Color.white;t.font=Resources.GetBuiltinResource<Font>("Arial.ttf");t.rectTransform.sizeDelta=r.sizeDelta;return r;
 }
 static void MakePad(Transform p,string label,Vector2 pos,bool look){
 var r=MakeButton(p,label,pos);var pad=r.gameObject.AddComponent<DragPad>();pad.look=look;
 }
}
public class DragPad:MonoBehaviour,IBeginDragHandler,IDragHandler,IEndDragHandler{
 public bool look; Vector2 start;
 public void OnBeginDrag(PointerEventData e){start=e.position;Set(e);}
 public void OnDrag(PointerEventData e){Set(e);}
 public void OnEndDrag(PointerEventData e){if(look)MobileControls.Look=Vector2.zero;else MobileControls.Move=Vector2.zero;}
 void Set(PointerEventData e){Vector2 d=(e.position-start)/90f;d=Vector2.ClampMagnitude(d,1);if(look)MobileControls.Look=d;else MobileControls.Move=d;}
}
public class FireHold:MonoBehaviour,IPointerDownHandler,IPointerUpHandler{
 public void OnPointerDown(PointerEventData e){MobileControls.Fire=true;}
 public void OnPointerUp(PointerEventData e){MobileControls.Fire=false;}
}
