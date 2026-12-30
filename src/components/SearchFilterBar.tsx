import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export type SortOption = "newest" | "name" | "price_desc" | "price_asc";

interface SearchFilterBarProps {
  query: string;
  onQueryChange: (text: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  placeholder?: string;
  onSubmit?: () => void;
}

const SearchFilterBar = ({
  query,
  onQueryChange,
  sortBy,
  onSortChange,
  placeholder = "Search...",
  onSubmit,
}: SearchFilterBarProps) => {
  return (
    <>
      <View>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={onQueryChange}
          placeholderTextColor="#94A3B8"
          placeholder="Search..."
          onSubmitEditing={onSubmit}
        />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0, flexShrink: 0 }}
        contentContainerStyle={styles.sortRow}
      >
        <TouchableOpacity
          style={[styles.chip, sortBy === "newest" && styles.activeChip]}
          onPress={() => onSortChange("newest")}
        >
          <Text
            style={[
              styles.chipText,
              sortBy === "newest" && styles.activeChipText,
            ]}
          >
            Newest
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chip, sortBy === "name" && styles.activeChip]}
          onPress={() => onSortChange("name")}
        >
          <Text
            style={[
              styles.chipText,
              sortBy === "name" && styles.activeChipText,
            ]}
          >
            Name A-Z
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chip, sortBy === "price_desc" && styles.activeChip]}
          onPress={() => onSortChange("price_desc")}
        >
          <Text
            style={[
              styles.chipText,
              sortBy === "price_desc" && styles.activeChipText,
            ]}
          >
            Highest Price
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chip, sortBy === "price_asc" && styles.activeChip]}
          onPress={() => onSortChange("price_asc")}
        >
          <Text
            style={[
              styles.chipText,
              sortBy === "price_asc" && styles.activeChipText,
            ]}
          >
            Lowest Price
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
};

export default SearchFilterBar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 8,
    marginBottom: 14,
  },
  summaryCard: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "600",
  },
  summaryValue: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 2,
  },
  listContent: {
    gap: 10,
    paddingBottom: 100,
  },
  emptyText: {
    textAlign: "center",
    color: "#64748B",
    fontSize: 15,
    marginTop: 48,
    paddingHorizontal: 24,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#0F172A",
  },
  sortRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
    marginBottom: 12,
  },
  chip: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  activeChip: {
    backgroundColor: "#0F172A",
    borderColor: "#0F172A",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
  },
  activeChipText: {
    color: "#FFFFFF",
  },
});
