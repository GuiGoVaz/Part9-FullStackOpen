import { useState, useEffect } from "react";
import type { Diary, Weather, Visibility } from "./types";
import diaryService from "./diaryService";

const App = () => {
  const [notification, setNotification] = useState("");
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [comment, setComment] = useState("");

  const [date, setDate] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("great");

  const visibilityOptions = ["great", "good", "ok", "poor"];

  const [weather, setWeather] = useState<Weather>("sunny");

  const weatherOptions = ["sunny", "rainy", "cloudy", "stormy", "windy"];

  useEffect(() => {
    diaryService.getAll().then((initialDiaries) => {
      setDiaries(initialDiaries);
    });
  }, []);

  const diaryCreation = (event: React.SyntheticEvent) => {
    event.preventDefault();
    if (comment === "") {
      setNotification("Error: missing comment");
      setTimeout(() => {
        setNotification("");
      }, 5000);
    } else if (date === "") {
      setNotification("Error: missing date");
      setTimeout(() => {
        setNotification("");
      }, 5000);
    } else {
      diaryService
        .create({ date, visibility, weather, comment })
        .then((returnedDiary) => {
          setDiaries(diaries.concat(returnedDiary));
        });
      setComment("");
    }
  };

  return (
    <div>
      <h2>Add new entry</h2>
      {notification !== "" && <p style={{ color: "red" }}>{notification}</p>}
      <form onSubmit={diaryCreation}>
        <div>
          <label htmlFor="date">date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div>
          visibility{" "}
          {visibilityOptions.map((option) => (
            <span key={option}>
              <label htmlFor={option}>{option}</label>
              <input
                type="radio"
                id={option}
                name="visibility"
                value={option}
                checked={visibility === option}
                onChange={(e) => setVisibility(e.target.value as Visibility)}
              />
            </span>
          ))}
        </div>
        <div>
          weather{" "}
          {weatherOptions.map((option) => (
            <span key={option}>
              <label htmlFor={option}>{option}</label>
              <input
                type="radio"
                id={option}
                name="weather"
                value={option}
                checked={weather === option}
                onChange={(e) => setWeather(e.target.value as Weather)}
              />
            </span>
          ))}
        </div>
        <div>
          <label>comment</label>
          <input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          />
        </div>

        <button type="submit">add</button>
      </form>
      <h2>Diary Entries</h2>
      <div>
        {diaries.map((diary) => (
          <div>
            <h3>
              <strong>{diary.date}</strong>
            </h3>
            <p>
              visibility: {diary.visibility} <br />
              weather: {diary.weather}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
