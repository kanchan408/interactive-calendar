import React, { useState, useEffect } from "react";

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [note, setNote] = useState("");

  // Load note
  useEffect(() => {
    const savedNote = localStorage.getItem("note");
    if (savedNote) setNote(savedNote);
  }, []);

  // Save note
  useEffect(() => {
    localStorage.setItem("note", note);
  }, [note]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const today = new Date();
  const todayDate = today.getDate();
  const todayMonth = today.getMonth();
  const todayYear = today.getFullYear();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const daysArray = [];

  // Previous month
  for (let i = firstDay - 1; i >= 0; i--) {
    daysArray.push({ day: prevMonthDays - i, current: false });
  }

  // Current month
  for (let i = 1; i <= totalDays; i++) {
    daysArray.push({ day: i, current: true });
  }

  // Next month
  const remaining = 42 - daysArray.length;
  for (let i = 1; i <= remaining; i++) {
    daysArray.push({ day: i, current: false });
  }

  const changeMonth = (type) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(type === "next" ? month + 1 : month - 1);
    setCurrentDate(newDate);
  };

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #e3f2fd, #fce4ec)",
        padding: "20px",
        fontFamily: "Arial"
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <button onClick={() => changeMonth("prev")}>⬅</button>
        <span style={{ margin: "0 10px", fontWeight: "bold" }}>
          {monthName} {year}
        </span>
        <button onClick={() => changeMonth("next")}>➡</button>
      </div>

      {/* Calendar Card */}
      <div
        style={{
          maxWidth: "500px",
          margin: "auto",
          padding: "12px",
          borderRadius: "12px",
          background: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
        }}
      >
        {/* Weekdays */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>
          {weekdays.map((day, index) => (
            <div
              key={day}
              style={{
                textAlign: "center",
                fontWeight: "bold",
                fontSize: "12px",
                padding: "4px",
                color: index === 6 ? "red" : "black"
              }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Dates */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: "4px"
          }}
        >
          {daysArray.map((item, index) => {
            const isSunday = index % 7 === 6;

            const isToday =
              item.day === todayDate &&
              item.current &&
              month === todayMonth &&
              year === todayYear;

            return (
              <div
                key={index}
                style={{
                  height: "34px",
                  textAlign: "center",
                  lineHeight: "34px",
                  borderRadius: "6px",
                  fontSize: "13px",
                  border: isToday ? "2px solid blue" : "1px solid #eee",
                  backgroundColor: isToday ? "#e3f2fd" : "#fff",
                  color: !item.current
                    ? "#bbb"
                    : isSunday
                    ? "red"
                    : "black",
                  fontWeight: isSunday ? "bold" : "normal",
                  transition: "0.2s"
                }}
              >
                {item.day}
              </div>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      <div style={{ textAlign: "center", marginTop: "15px" }}>
        <h4> Notes</h4>
        <textarea
          rows="3"
          placeholder="Write your monthly plans..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{
            width: "90%",
            maxWidth: "500px",
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />
      </div>
    </div>
  );
}

export default Calendar;