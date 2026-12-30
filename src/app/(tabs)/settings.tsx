import { useCollection } from "@/context/CollectionContext";
import { exportCollectionToPdf } from "@/utils/pdfGenerator";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SettingsScreen() {
  const { currency, toggleCurrency, collection, clearCollection } =
    useCollection();
  const handleClearCollection = () => {
    if (collection.length === 0) {
      Alert.alert("Empty", "Your collection is already empty.");
      return;
    }

    Alert.alert(
      "Clear collection",
      `Are you sure you want to delete all ${collection.length} cards?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete all",
          style: "destructive",
          onPress: async () => {
            await clearCollection();
          },
        },
      ],
    );
  };

  const handleExportPdf = async () => {
    const success = await exportCollectionToPdf(collection);
    if (!success) {
      Alert.alert("Could not generate PDF");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Settings</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Currency</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[
                styles.currencyButton,
                currency === "EUR" && styles.currencyButtonActive,
              ]}
              onPress={() => {
                if (currency !== "EUR") toggleCurrency();
              }}
            >
              <Text
                style={[
                  styles.currencyText,
                  currency === "EUR" && styles.currencyTextActive,
                ]}
              >
                EUR (€)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.currencyButton,
                currency === "USD" && styles.currencyButtonActive,
              ]}
              onPress={() => {
                if (currency !== "USD") toggleCurrency();
              }}
            >
              <Text
                style={[
                  styles.currencyText,
                  currency === "USD" && styles.currencyTextActive,
                ]}
              >
                USD ($)
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.exportButton}
            onPress={handleExportPdf}
          >
            <Text style={styles.exportButtonText}>
              Export collection to PDF
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Collection</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Saved cards</Text>
            <Text style={styles.label}>{collection.length}</Text>
          </View>
          <TouchableOpacity
            style={styles.dangerButton}
            onPress={handleClearCollection}
          >
            <Text style={styles.dangerButtonText}>Clear collection</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 8,
    marginBottom: 24,
  },
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0F172A",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  label: {
    fontSize: 15,
    color: "#475569",
    fontWeight: "500",
  },
  value: {
    fontSize: 15,
    color: "#0F172A",
    fontWeight: "700",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  currencyButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  currencyButtonActive: {
    backgroundColor: "#0F172A",
    borderColor: "#0F172A",
  },
  currencyText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
  },
  currencyTextActive: {
    color: "#FFFFFF",
  },
  dangerButton: {
    backgroundColor: "#FEE2E2",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  dangerButtonText: {
    color: "#DC2626",
    fontSize: 15,
    fontWeight: "700",
  },
  exportButton: {
    backgroundColor: "#0F172A",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  exportButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
