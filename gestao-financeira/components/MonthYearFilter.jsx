import { Picker } from "@react-native-picker/picker";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { months } from "../constants/months";
import { globalStyles } from "../styles/globalStyles";

const currentYear = new Date().getFullYear();
const years = [
  { label: "Todos", value: "" },
  ...Array.from({ length: 7 }, (_, index) => {
    const year = String(currentYear - 3 + index);
    return { label: year, value: year };
  }),
];

export default function MonthYearFilter({ filters, setFilters }) {
  return (
    <View style={styles.container}>
      <View style={styles.field}>
        <Text style={globalStyles.inputLabel}>Mês</Text>
        <View style={styles.picker}>
          <Picker
            selectedValue={filters.month}
            onValueChange={(month) => setFilters({ ...filters, month })}
          >
            {months.map((month) => (
              <Picker.Item
                key={month.value || "all-months"}
                label={month.label}
                value={month.value}
              />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.field}>
        <Text style={globalStyles.inputLabel}>Ano</Text>
        <View style={styles.picker}>
          <Picker
            selectedValue={filters.year}
            onValueChange={(year) => setFilters({ ...filters, year })}
          >
            {years.map((year) => (
              <Picker.Item
                key={year.value || "all-years"}
                label={year.label}
                value={year.value}
              />
            ))}
          </Picker>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
  },
  field: {
    flex: 1,
  },
  picker: {
    minHeight: 44,
    borderColor: colors.secondaryText,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
});
