import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function FiltersScreen() {
  const router = useRouter();

  // Dropdown States
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);

  const [district, setDistrict] = useState("");
  const [districtDropdownOpen, setDistrictDropdownOpen] = useState(false);

  // Driver toggle
  const [withDriver, setWithDriver] = useState(true);

  // Price slider
  const [price, setPrice] = useState("20000");
  const [barWidth, setBarWidth] = useState(0);

  // Date Picker
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  // Calendar modal state (custom calendar)
  const [pickerMonth, setPickerMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setPickerMonth(
      new Date(pickerMonth.getFullYear(), pickerMonth.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setPickerMonth(
      new Date(pickerMonth.getFullYear(), pickerMonth.getMonth() + 1, 1)
    );
  };

  const formatLabel = (d: Date) =>
    `${String(d.getDate()).padStart(2, "0")}/${String(
      d.getMonth() + 1
    ).padStart(2, "0")}/${d.getFullYear()}`;

  const parseLabel = (lab: string | null) => {
    if (!lab) return null;
    const parts = lab.split("/");
    if (parts.length !== 3) return null;
    const dd = parseInt(parts[0], 10);
    const mm = parseInt(parts[1], 10) - 1;
    const yyyy = parseInt(parts[2], 10);
    return new Date(yyyy, mm, dd);
  };

  const renderCalendarDays = (
    onSelect: (d: Date) => void,
    selected: string | null
  ) => {
    const daysInMonth = getDaysInMonth(pickerMonth);
    const firstDay = getFirstDayOfMonth(pickerMonth);
    const cells: any[] = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push(<View key={`e-${i}`} style={styles.calendarDayEmpty} />);
    }

    const sd = parseLabel(startDate);
    const ed = parseLabel(endDate);

    for (let d = 1; d <= daysInMonth; d++) {
      const full = new Date(
        pickerMonth.getFullYear(),
        pickerMonth.getMonth(),
        d
      );
      const label = `${String(full.getDate()).padStart(2, "0")}/${String(
        full.getMonth() + 1
      ).padStart(2, "0")}/${full.getFullYear()}`;

      const isStart = startDate === label;
      const isEnd = endDate === label;
      const inRange = sd && ed && full >= sd && full <= ed;

      const dayStyle: any[] = [styles.calendarDay];
      if (isStart || isEnd) dayStyle.push(styles.calendarDaySelected);
      else if (inRange) dayStyle.push(styles.calendarDayInRange);

      const textStyle: any[] = [styles.calendarDayText];
      if (isStart || isEnd) textStyle.push(styles.calendarDayTextSelected);
      else if (inRange) textStyle.push(styles.calendarDayInRangeText);

      cells.push(
        <Pressable
          key={`d-${d}`}
          onPress={() => onSelect(full)}
          style={dayStyle}
        >
          <Text style={textStyle}>{d}</Text>
        </Pressable>
      );
    }

    return cells;
  };

  const selectStartDate = (d: Date) => {
    const lab = formatLabel(d);
    // if an end date exists and selected start is after end, swap them
    const ed = parseLabel(endDate);
    if (ed && d > ed) {
      // swap: new start becomes previous end, end becomes selected date
      setStartDate(formatLabel(ed));
      setEndDate(lab);
    } else {
      setStartDate(lab);
    }
    setShowStartPicker(false);
  };

  const selectEndDate = (d: Date) => {
    const lab = formatLabel(d);
    const sd = parseLabel(startDate);
    if (sd && d < sd) {
      // swap so start <= end
      setEndDate(formatLabel(sd));
      setStartDate(lab);
    } else {
      setEndDate(lab);
    }
    setShowEndPicker(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F3F7FF" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="close-outline" size={32} color="#333" />
          </Pressable>
          <Text style={styles.headerTitle}>Filters</Text>
        </View>

        {/* Banner */}
        <ImageBackground
          source={require("../../assets/images/filter_banner.png")}
          style={styles.bannerBox}
          imageStyle={{ borderRadius: 18 }}
          resizeMode="cover"
        >
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerText}>Filter your perfect Ride</Text>
          </View>
        </ImageBackground>

        <View style={styles.content}>
          {/* Vehicle Type */}
          <Text style={styles.label}>Vehicle Type</Text>

          <View style={styles.dropdownContainer}>
            <Pressable
              style={styles.dropdown}
              onPress={() => setVehicleDropdownOpen((s) => !s)}
            >
              <Text
                style={[
                  styles.dropdownInput,
                  !vehicleType && styles.dropdownPlaceholder,
                ]}
              >
                {vehicleType || "Select vehicle type"}
              </Text>

              <Ionicons
                name={
                  vehicleDropdownOpen
                    ? "chevron-up-outline"
                    : "chevron-down-outline"
                }
                size={22}
                color="#666"
                style={styles.dropdownIcon}
              />
            </Pressable>

            {vehicleDropdownOpen && (
              <View style={styles.dropdownOptions}>
                {["Car", "Van", "Bike", "Tuk Tuk"].map((v) => (
                  <Pressable
                    key={v}
                    onPress={() => {
                      setVehicleType(v);
                      setVehicleDropdownOpen(false);
                    }}
                    style={styles.dropdownOption}
                  >
                    <Text style={styles.dropdownOptionText}>{v}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          <Text style={styles.helperText}>
            Choose from cars, vans, bikes and more
          </Text>

          {/* Driver Buttons */}
          <View style={styles.row}>
            {/* With Driver */}
            <Pressable
              style={[
                styles.driverToggle,
                withDriver && styles.driverToggleActive,
              ]}
              onPress={() => setWithDriver(true)}
            >
              <Text
                style={[
                  styles.driverToggleText,
                  withDriver && styles.driverToggleTextActive,
                ]}
              >
                With Driver
              </Text>
            </Pressable>

            {/* Without Driver */}
            <Pressable
              style={[
                styles.driverToggle,
                !withDriver && styles.driverToggleActive,
              ]}
              onPress={() => setWithDriver(false)}
            >
              <Text
                style={[
                  styles.driverToggleText,
                  !withDriver && styles.driverToggleTextActive,
                ]}
              >
                Without Driver
              </Text>
            </Pressable>
          </View>

          {/* Price Range */}
          <Text style={styles.label}>Price Range</Text>

          <Text style={styles.priceRange}>
            Rs. 1,000 – Rs. {Number(price).toLocaleString()}
          </Text>

          <View
            style={styles.sliderContainer}
            onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
          >
            <Pressable
              style={styles.sliderTrack}
              onPress={(e) => {
                if (!barWidth) return;
                const min = 1000;
                const max = 20000;
                const step = 500;
                const x = e.nativeEvent.locationX;
                let ratio = x / barWidth;
                if (ratio < 0) ratio = 0;
                if (ratio > 1) ratio = 1;

                const raw =
                  min + Math.round(((max - min) * ratio) / step) * step;

                setPrice(String(Math.max(min, Math.min(max, raw))));
              }}
            >
              <View style={styles.sliderBackground} />
              <View
                style={[
                  styles.sliderFill,
                  {
                    width: barWidth
                      ? ((Number(price) - 1000) / (20000 - 1000)) * barWidth
                      : 0,
                  },
                ]}
              />
              <View
                style={[
                  styles.sliderKnob,
                  {
                    left: barWidth
                      ? ((Number(price) - 1000) / (20000 - 1000)) * barWidth -
                        12
                      : -12,
                  },
                ]}
              />
            </Pressable>
          </View>

          {/* District */}
          <Text style={styles.label}>District</Text>

          <View style={styles.dropdownContainer}>
            <Pressable
              style={styles.dropdown}
              onPress={() => setDistrictDropdownOpen((s) => !s)}
            >
              <Text
                style={[
                  styles.dropdownInput,
                  !district && styles.dropdownPlaceholder,
                ]}
              >
                {district || "Select district"}
              </Text>

              <Ionicons
                name={
                  districtDropdownOpen
                    ? "chevron-up-outline"
                    : "chevron-down-outline"
                }
                size={22}
                color="#666"
                style={styles.dropdownIcon}
              />
            </Pressable>

            {districtDropdownOpen && (
              <View style={styles.dropdownOptions}>
                {["Colombo", "Homagama", "Gampaha", "Nuwara"].map((d) => (
                  <Pressable
                    key={d}
                    onPress={() => {
                      setDistrict(d);
                      setDistrictDropdownOpen(false);
                    }}
                    style={styles.dropdownOption}
                  >
                    <Text style={styles.dropdownOptionText}>{d}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          {/* Availability Dates */}
          <Text style={styles.label}>Availability Dates</Text>

          <View style={styles.dateRow}>
            {/* Start Date */}
            <Pressable
              style={styles.dateBox}
              onPress={() => setShowStartPicker(true)}
            >
              <Ionicons name="calendar-outline" size={22} color="#1E90FF" />
              <Text style={styles.dateText}>
                {startDate ? startDate : "Start Date"}
              </Text>
            </Pressable>

            {/* End Date */}
            <Pressable
              style={styles.dateBox}
              onPress={() => setShowEndPicker(true)}
            >
              <Ionicons name="calendar-outline" size={22} color="#1E90FF" />
              <Text style={styles.dateText}>
                {endDate ? endDate : "End Date"}
              </Text>
            </Pressable>
          </View>

          {/* --- DATE PICKERS (custom calendar modals) --- */}
          <Modal transparent visible={showStartPicker} animationType="fade">
            <Pressable
              style={styles.pickerBackdrop}
              onPress={() => setShowStartPicker(false)}
            >
              <View style={styles.calendarContainer}>
                <View style={styles.monthHeaderContainer}>
                  <Pressable onPress={handlePrevMonth}>
                    <Ionicons name="chevron-back" size={20} color="#1E90FF" />
                  </Pressable>
                  <Text style={styles.monthHeaderText}>
                    {pickerMonth.toLocaleString("default", {
                      month: "long",
                      year: "numeric",
                    })}
                  </Text>
                  <Pressable onPress={handleNextMonth}>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color="#1E90FF"
                    />
                  </Pressable>
                </View>

                <View style={styles.weekDaysRow}>
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (d) => (
                      <Text key={d} style={styles.weekDayText}>
                        {d}
                      </Text>
                    )
                  )}
                </View>

                <View style={styles.calendarGrid}>
                  {renderCalendarDays(selectStartDate, startDate)}
                </View>

                <Pressable
                  style={styles.calendarCloseBtn}
                  onPress={() => setShowStartPicker(false)}
                >
                  <Text style={styles.calendarCloseBtnText}>Close</Text>
                </Pressable>
              </View>
            </Pressable>
          </Modal>

          <Modal transparent visible={showEndPicker} animationType="fade">
            <Pressable
              style={styles.pickerBackdrop}
              onPress={() => setShowEndPicker(false)}
            >
              <View style={styles.calendarContainer}>
                <View style={styles.monthHeaderContainer}>
                  <Pressable onPress={handlePrevMonth}>
                    <Ionicons name="chevron-back" size={20} color="#1E90FF" />
                  </Pressable>
                  <Text style={styles.monthHeaderText}>
                    {pickerMonth.toLocaleString("default", {
                      month: "long",
                      year: "numeric",
                    })}
                  </Text>
                  <Pressable onPress={handleNextMonth}>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color="#1E90FF"
                    />
                  </Pressable>
                </View>

                <View style={styles.weekDaysRow}>
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (d) => (
                      <Text key={d} style={styles.weekDayText}>
                        {d}
                      </Text>
                    )
                  )}
                </View>

                <View style={styles.calendarGrid}>
                  {renderCalendarDays(selectEndDate, endDate)}
                </View>

                <Pressable
                  style={styles.calendarCloseBtn}
                  onPress={() => setShowEndPicker(false)}
                >
                  <Text style={styles.calendarCloseBtnText}>Close</Text>
                </Pressable>
              </View>
            </Pressable>
          </Modal>

          {/* APPLY BUTTON */}
          <Pressable style={styles.applyBtn} onPress={() => router.back()}>
            <Text style={styles.applyText}>Apply Filters</Text>
          </Pressable>

          {/* Reset */}
          <Pressable
            style={{ alignSelf: "center" }}
            onPress={() => {
              setVehicleType("");
              setDistrict("");
              setWithDriver(true);
              setPrice("20000");
              setStartDate(null);
              setEndDate(null);
            }}
          >
            <Text style={styles.resetText}>Reset Filters</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 16,
    marginTop: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
  },
  bannerBox: {
    width: "auto",
    height: 120,
    borderRadius: 18,
    marginHorizontal: 20,
    marginBottom: 0,
    overflow: "hidden",
  },
  bannerOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  bannerText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  content: {
    padding: 20,
    paddingTop: 0,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 20,
  },
  helperText: {
    color: "#777",
    marginTop: 6,
    marginBottom: 10,
  },
  dropdownContainer: {
    width: "100%",
  },
  dropdown: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  dropdownInput: {
    padding: 14,
    fontSize: 16,
    color: "#333",
  },
  dropdownPlaceholder: {
    color: "#9AA4B2",
  },
  dropdownIcon: {
    position: "absolute",
    right: 14,
    top: 16,
  },
  dropdownOptions: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginTop: 8,
  },
  dropdownOption: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  dropdownOptionText: {
    fontSize: 16,
    color: "#333",
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginTop: 10,
  },

  /* ---- Driver Toggle (Fixed, Modern, Clean) ---- */
  driverToggle: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#1E90FF",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  driverToggleActive: {
    backgroundColor: "#1E90FF",
  },
  driverToggleText: {
    color: "#1E90FF",
    fontWeight: "600",
  },
  driverToggleTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
  driverBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 30,
    backgroundColor: "#1E90FF",
    alignItems: "center",
  },
  driverActive: {
    backgroundColor: "#1E90FF",
  },
  driverText: {
    color: "#fff",
    fontWeight: "700",
  },
  driverBtnOutline: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#1E90FF",
    alignItems: "center",
  },
  driverActiveOutline: {
    backgroundColor: "#1E90FF",
  },
  driverTextOutline: {
    color: "#1E90FF",
    fontWeight: "600",
  },
  driverTextOutlineActive: {
    color: "#fff",
    fontWeight: "700",
  },
  priceRange: {
    marginTop: 6,
    color: "#555",
    fontWeight: "600",
  },
  sliderContainer: {
    marginTop: 12,
    marginBottom: 6,
  },
  sliderTrack: {
    height: 36,
    justifyContent: "center",
  },
  sliderBackground: {
    height: 8,
    backgroundColor: "#E6EDF9",
    borderRadius: 8,
  },
  sliderFill: {
    position: "absolute",
    left: 0,
    height: 8,
    backgroundColor: "#1E90FF",
    borderRadius: 8,
  },
  sliderKnob: {
    position: "absolute",
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#1E90FF",
    top: 6,
    elevation: 2,
  },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  dateBox: {
    width: "48%",
    padding: 14,
    borderRadius: 16,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    elevation: 3,
  },
  dateText: {
    color: "#444",
    fontSize: 15,
    fontWeight: "600",
  },
  applyBtn: {
    backgroundColor: "#1E90FF",
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 30,
  },
  applyText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
  },
  resetText: {
    color: "#1E90FF",
    marginTop: 14,
    fontSize: 15,
    fontWeight: "600",
  },
  pickerBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  calendarContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    width: "100%",
    maxWidth: 520,
    padding: 12,
  },
  monthHeaderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  monthHeaderText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },
  weekDaysRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  weekDayText: {
    flex: 1,
    textAlign: "center",
    fontSize: 12,
    color: "#777",
    fontWeight: "700",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  calendarDay: {
    width: "14.28%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginBottom: 6,
  },
  calendarDayEmpty: {
    width: "14.28%",
    aspectRatio: 1,
    marginBottom: 6,
  },
  calendarDaySelected: {
    backgroundColor: "#1E90FF",
  },
  calendarDayInRange: {
    backgroundColor: "rgba(30,144,255,0.15)",
  },
  calendarDayText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "600",
  },
  calendarDayInRangeText: {
    color: "#1E90FF",
  },
  calendarDayTextSelected: {
    color: "#fff",
  },
  calendarCloseBtn: {
    backgroundColor: "#1E90FF",
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  calendarCloseBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },
});
