using UnityEngine;

namespace Nexora
{
    public class RuntimeBootstrap : MonoBehaviour
    {
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        private static void CreateGame()
        {
            if (FindObjectOfType<RuntimeBootstrap>() != null) return;
            var go = new GameObject("NEXORA_RuntimeBootstrap");
            go.AddComponent<RuntimeBootstrap>();
        }

        private void Start()
        {
            BuildArena();
            CreatePlayer();
            CreateHUD();
        }

        private void BuildArena()
        {
            RenderSettings.ambientLight = new Color(.55f, .58f, .62f);
            var ground = GameObject.CreatePrimitive(PrimitiveType.Plane);
            ground.name = "Training Ground";
            ground.transform.localScale = new Vector3(12, 1, 12);
            ground.GetComponent<Renderer>().material.color = new Color(.24f, .38f, .22f);

            for (int i = 0; i < 24; i++)
            {
                var cover = GameObject.CreatePrimitive(i % 2 == 0 ? PrimitiveType.Cube : PrimitiveType.Cylinder);
                cover.name = "Cover_" + i;
                cover.transform.position = new Vector3(Random.Range(-38, 38), .8f, Random.Range(-38, 38));
                cover.transform.localScale = i % 2 == 0 ? new Vector3(3, 1.6f, 2) : new Vector3(1.5f, 1.6f, 1.5f);
                cover.GetComponent<Renderer>().material.color = new Color(.38f, .34f, .28f);
            }

            var lightGo = new GameObject("Sun");
            var light = lightGo.AddComponent<Light>();
            light.type = LightType.Directional;
            light.intensity = 1.15f;
            lightGo.transform.rotation = Quaternion.Euler(50, -30, 0);
        }

        private void CreatePlayer()
        {
            var player = new GameObject("NEXORA_Player");
            player.transform.position = new Vector3(0, 1, -8);
            var controller = player.AddComponent<CharacterController>();
            controller.height = 1.8f;
            controller.radius = .35f;
            player.AddComponent<ThirdPersonMover>();

            var cameraGo = new GameObject("PlayerCamera");
            cameraGo.tag = "MainCamera";
            cameraGo.transform.position = player.transform.position + new Vector3(0, 3, -5);
            cameraGo.AddComponent<Camera>();
            cameraGo.AddComponent<AudioListener>();
            var follow = cameraGo.AddComponent<FollowCamera>();
            follow.target = player.transform;
        }

        private void CreateHUD()
        {
            var canvasGo = new GameObject("NEXORA_HUD");
            var canvas = canvasGo.AddComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            canvasGo.AddComponent<UnityEngine.UI.CanvasScaler>();
            canvasGo.AddComponent<UnityEngine.UI.GraphicRaycaster>();
            var textGo = new GameObject("Hint");
            textGo.transform.SetParent(canvasGo.transform, false);
            var text = textGo.AddComponent<UnityEngine.UI.Text>();
            text.text = "NEXORA  |  TRAINING MODE";
            text.font = Resources.GetBuiltinResource<Font>("Arial.ttf");
            text.fontSize = 24;
            text.color = Color.white;
            text.rectTransform.anchorMin = new Vector2(0, 1);
            text.rectTransform.anchorMax = new Vector2(0, 1);
            text.rectTransform.pivot = new Vector2(0, 1);
            text.rectTransform.anchoredPosition = new Vector2(20, -20);
            text.rectTransform.sizeDelta = new Vector2(500, 50);
        }
    }
}