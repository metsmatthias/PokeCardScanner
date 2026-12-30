import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CameraScannerProps {
  onCardScanned: (cardName: string, cardNumber?: string) => void;
}

export default function CameraScanner({ onCardScanned }: CameraScannerProps) {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const readTextFromImage = async (base64Image: string): Promise<string> => {
    const formData = new FormData();
    formData.append("base64Image", `data:image/jpeg;base64,${base64Image}`);
    formData.append("apikey", "K8176571972729688957");
    formData.append("language", "eng");

    const response = await fetch("https://api.ocr.space/parse/image", {
      method: "POST",
      body: formData,
    });

    const json = await response.json();
    return json.ParsedResults?.[0]?.ParsedText ?? "";
  };

  const takePicture = async () => {
    if (!cameraRef.current) return;

    const photo = await cameraRef.current.takePictureAsync({
      base64: true,
      quality: 0.6,
    });
    if (!photo?.base64) return;

    // 1. Lees alle tekst van de foto
    const text = await readTextFromImage(photo.base64);
    console.log("Gelezen tekst:", text);

    // 2. Zoek het kaartnummer (bv 58/102 en RC28/RC32)
    const numberMatch = text.match(/([A-Z]{0,2}\d+)\s*\/\s*([A-Z]{0,2}\d+)/);
    const cardNumber = numberMatch ? numberMatch[1] : "";

    // 3. Pak de eerste normale regel als kaartnaam (bijv. "Flareon")
    const lines = text
      .split("\n")
      .map((l) =>
        l
          .replace(/^(BASIC|BASIS|STAGE\s*\d?|MEGA|EX|GX|VMAX|VSTAR)\b\s*/i, "")
          .replace(/\s+(EX|EY|GX|B)$/i, "")
          .trim(),
      )
      .filter((l) => l.length > 2 && !/^(HP|\d)/i.test(l));

    const cardName = lines[0];

    if (!cardName) {
      Alert.alert("Could not read card");
      return;
    }

    console.log("Found:", { name: cardName, number: cardNumber });
    onCardScanned(cardName, cardNumber);
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef} />

      <View style={styles.overlay} pointerEvents="none">
        <View style={styles.cardFrame} />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <Text style={styles.captureText}>Scan card</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    width: "100%",
    alignItems: "center",
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  button: {
    flex: 1,
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  cardFrame: {
    width: 260,
    height: 360,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    borderRadius: 16,
  },
  captureButton: {
    backgroundColor: "#0F172A",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30,
  },
  captureText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
