"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isFunctionalityOpen, setIsFunctionalityOpen] = useState(false);
  const [isExamplesOpen, setIsExamplesOpen] = useState(false);

  const functionalityCatalog = [
    {
      category: "Feed",
      endpoints: [
        { method: "GET", description: "Get instrument feed posts" },
        { method: "GET", description: "Get user feed posts" },
        { method: "POST", description: "Post user feed post" },
      ],
    },
  ];
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="relative w-64 h-full mx-auto">
          <svg version="1.1" viewBox="0 0 156 49" xmlns="http://www.w3.org/2000/svg">
            <title>eToro</title>
            <path
              className="logoColor"
              d="m155.7 18.1c-0.9-3.4-7.9-11.2-13-17.5-0.1-0.1-0.4-0.6-1-0.6-0.5 0-0.9 0.5-0.7 0.9s5.1 10.6 4.2 13.9c-0.9 3.4-5.4 2.7-6.1 2.7-0.4 0-0.1 0.3 0.3 0.7 2.5 2.2 4.1 5.3 4.1 9.3v3c0 0.1 0 0.1 0.1 0.1 5.7-0.5 14.4-4 12.1-12.5"
            ></path>
            <path
              className="logoColor"
              d="m133.6 37.8c0 2.9-3.9 4.5-6.4 4.5-2.7 0-6.5-1.6-6.5-4.5v-10.2c0-2.9 3.8-4.2 6.5-4.2 2.5 0 6.4 1.4 6.4 4.2v10.2zm-6.4-20.8c-6 0.1-13 3.5-13 10.5v10.7c0 7.1 7 10.5 13 10.5 5.9-0.1 12.9-3.4 12.9-10.5v-10.6c0-7-7-10.5-12.9-10.6"
            ></path>
            <path
              className="logoColor"
              d="m88.4 37.8c0 2.9-3.9 4.5-6.4 4.5-2.7 0-6.5-1.6-6.5-4.5v-10.2c0-2.9 3.8-4.2 6.5-4.2 2.5 0 6.4 1.4 6.4 4.2v10.2zm-6.5-20.8c-6 0.1-13 3.5-13 10.5v10.7c0 7.1 7 10.5 13 10.5 5.9-0.1 12.9-3.4 12.9-10.5v-10.6c0-7-7-10.5-12.9-10.6"
            ></path>
            <path
              className="logoColor"
              d="m16.7 18.2c0.4-0.4 0.7-0.7 0.3-0.7-0.7 0-5.2 0.7-6.1-2.7s4-13.5 4.2-13.9c0.1-0.4-0.2-0.9-0.8-0.9-0.5 0-0.9 0.6-1 0.6-5 6.3-12.1 14.1-13 17.5-2.3 8.5 6.6 12 12.2 12.6 0.1 0 0.1-0.1 0.1-0.1v-3c0.1-4.1 1.6-7.2 4.1-9.4"
            ></path>
            <path
              className="logoColor"
              d="m68.5 19.4c-4.8-1.3-8.3-1.8-13.5-1.8-5.1 0-8.7 0.5-13.5 1.8-0.2 0.1-0.3 0.3-0.2 0.4 1.6 1.4 2.3 3.2 2.6 5.2 2.6-0.6 5-1 7.8-1.2v24.7c0 0.1 0.1 0.1 0.2 0.1h6.2c0.1 0 0.2 0 0.2-0.1v-24.7c2.7 0.2 4.9 0.5 7.5 1.2 0.4-2 1.2-3.9 2.9-5.2 0-0.2-0.1-0.4-0.2-0.4"
            ></path>
            <path
              className="logoColor"
              d="m114.4 17.3c-0.5-0.1-1.8-0.3-3-0.2-5.9 0.2-12.6 3.7-12.6 10.5v21.1c0 0.1 0.1 0.1 0.2 0.1h6.2c0.1 0 0.2 0 0.2-0.1v-21.1c0-2.3 2.8-3.6 5.1-4.1 0.7-2.2 2-3.9 4-5.5 0.3-0.3 0.2-0.7-0.1-0.7"
            ></path>
            <path
              className="logoColor"
              d="m34.6 29.4c0 0.1 0 0.1-0.1 0.2 0 0.1-0.1 0.1-0.2 0.1h-11.8v-2.1c0-2.9 3.5-4.3 6.2-4.3 2.6 0 5.9 1.4 5.9 4.3v1.8zm-5.9-12.6c-6.1 0.1-12.8 3.6-12.8 10.7v10.8c0 7.2 6.7 10.6 12.8 10.7 4.4 0 9.3-1.8 11.7-5.7 0.1-0.1 0-0.3-0.1-0.4-2.1-1.2-3.3-1.9-5.4-3-0.1 0-0.1 0-0.2 0.1-1.1 1.9-4 2.9-6 2.9-2.7 0-6.2-1.7-6.2-4.6v-3.2h16.9c0.9 0 1.6-0.7 1.6-1.6v-5.9c0-7.2-6.3-10.7-12.3-10.8"
            ></path>
          </svg>
        </div>
        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">Welcome to the eToro vibe-coding platform</li>
          <li className="mb-2 tracking-[-.01em]">
            <button
              type="button"
              className="underline underline-offset-4 hover:no-underline cursor-pointer"
              onClick={() => setIsFunctionalityOpen((v) => !v)}
            >
              click here (open list below) to see the available functionality
            </button>
          </li>
          <li className="tracking-[-.01em]">
            <button
              type="button"
              className="underline underline-offset-4 hover:no-underline cursor-pointer"
              onClick={() => setIsExamplesOpen((v) => !v)}
            >
              click here to see example prompts
            </button>
          </li>
        </ol>

        {isFunctionalityOpen && (
          <div className="w-full max-w-2xl mt-2 border border-black/[.08] dark:border-white/[.145] rounded-md p-4 bg-white/50 dark:bg-black/20">
            <h3 className="font-semibold mb-3">Available functionality</h3>
            <div className="space-y-4">
              {functionalityCatalog.map((section) => (
                <div key={section.category}>
                  <h4 className="font-medium mb-2">{section.category}</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {section.endpoints.map((ep, idx) => (
                      <li key={`${section.category}-${idx}`}>
                        <span className="inline-block rounded px-1 py-0.5 text-xs font-semibold mr-2 bg-black/[.05] dark:bg-white/[.08]">
                          {ep.method}
                        </span>
                        {ep.description}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {isExamplesOpen && (
          <div className="w-full max-w-2xl mt-2 border border-black/[.08] dark:border-white/[.145] rounded-md p-4 bg-white/50 dark:bg-black/20">
            <h3 className="font-semibold mb-3">Example prompts</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Show the latest 10 instrument feed posts for instrument ID 1001.</li>
              <li>Get my user feed posts from the last 7 days.</li>
              <li>Post a new update to my feed with text: “Hello eToro!”.</li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
