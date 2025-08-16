"use client";
import React, { useState, useRef } from "react";
import { ChopinLoginButton } from "../ChopinLoginButton";
import "../globals.css";

type PomodoroHistory = {
  type: string;
  start: string;
  duration: number;
};

const WORK_DURATION = 25 * 60; // 25 phút
const BREAK_DURATION = 5 * 60; // 5 phút

export default function PomodoroTimer() {
  const [isWorking, setIsWorking] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(WORK_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [history, setHistory] = useState<PomodoroHistory[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [user, setUser] = useState<string | null>(null);

  function startTimer() {
    if (isRunning) return;
    setIsRunning(true);
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setIsRunning(false);
          const now = new Date();
          setHistory((h) => [
            ...h,
            {
              type: isWorking ? "Làm việc" : "Nghỉ",
              start: now.toLocaleTimeString(),
              duration: isWorking ? WORK_DURATION : BREAK_DURATION,
            },
          ]);
          setIsWorking(!isWorking);
          setSecondsLeft(isWorking ? BREAK_DURATION : WORK_DURATION);
          return isWorking ? BREAK_DURATION : WORK_DURATION;
        }
        return prev - 1;
      });
    }, 1000);
  }

  function stopTimer() {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }

  function resetTimer() {
    stopTimer();
    setSecondsLeft(isWorking ? WORK_DURATION : BREAK_DURATION);
  }

  function formatTime(sec: number) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  return (
    <div className="pomodoro-container">
      <div className="login-bar">
        <ChopinLoginButton />
      </div>
      <h1 className="pomodoro-title">Pomodoro Timer</h1>
      <div className="pomodoro-status">
        {isWorking ? "Làm việc" : "Nghỉ ngơi"}
      </div>
      <div className="pomodoro-timer">
        {formatTime(secondsLeft)}
      </div>
      <div className="pomodoro-controls">
        <button onClick={startTimer} disabled={isRunning} className="pomodoro-btn start">Bắt đầu</button>
        <button onClick={stopTimer} disabled={!isRunning} className="pomodoro-btn stop">Dừng</button>
        <button onClick={resetTimer} className="pomodoro-btn reset">Đặt lại</button>
      </div>
      <h2 className="pomodoro-history-title">Lịch sử/Phiên làm việc</h2>
      <ul className="pomodoro-history">
        {history.length === 0 && <li>Chưa có phiên nào</li>}
        {history.map((item, idx) => (
          <li key={idx}>
            [{item.type}] Bắt đầu: {item.start} - Thời lượng: {Math.floor(item.duration/60)} phút
          </li>
        ))}
      </ul>
      <style jsx>{`
        .pomodoro-container {
          max-width: 400px;
          margin: 40px auto;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.12);
          padding: 32px 16px 24px 16px;
        }
        .login-bar {
          display: flex;
          justify-content: flex-end;
        }
        .pomodoro-title {
          text-align: center;
          font-size: 2.2rem;
          margin-bottom: 16px;
          color: #d84315;
        }
        .pomodoro-status {
          text-align: center;
          font-size: 1.2rem;
          margin-bottom: 12px;
        }
        .pomodoro-timer {
          text-align: center;
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 16px;
          color: #1565c0;
        }
        .pomodoro-controls {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 20px;
        }
        .pomodoro-btn {
          padding: 8px 18px;
          font-size: 1rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .pomodoro-btn.start {
          background: #43a047;
          color: #fff;
        }
        .pomodoro-btn.stop {
          background: #e53935;
          color: #fff;
        }
        .pomodoro-btn.reset {
          background: #bdbdbd;
          color: #222;
        }
        .pomodoro-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .pomodoro-history-title {
          font-size: 1.1rem;
          margin-top: 18px;
          margin-bottom: 8px;
          color: #333;
        }
        .pomodoro-history {
          list-style: none;
          padding: 0;
          font-size: 0.98rem;
        }
        .pomodoro-history li {
          margin-bottom: 4px;
        }
      `}</style>
    </div>
  );
}