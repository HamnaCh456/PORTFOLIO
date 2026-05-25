import { ResumeData } from "../lib/resume/types";
import { Timeline } from "./Timeline";

const resumeData: ResumeData = {
  experiences: [
    {
      company: "Independent AI Projects",
      period: "2024 - Present",
      positions: [
        {
          title: "AI Engineer & Builder",
          description: [
            "Designed and shipped the Historical Figure Storyteller — a multi-agent app that turns authentic historical sources into multilingual AI-generated story videos using CrewAI, Google Gemini, Deepgram and MoviePy.",
            "Built an AI Inbox Assistant that drafts customer email replies using Gmail OAuth, FastAPI, React, and Gemini-powered RAG so responses stay grounded in company-specific knowledge.",
            "Published my first Model Context Protocol (MCP) server with FastMCP, enabling LLM clients like Cursor and Gemini CLI to send real emails through Resend.",
            "Built a Data Analyst Agent on Groq + DuckDB that handles multiple files and multiple natural-language queries in a single run.",
          ],
        },
      ],
    },
    {
      company: "Full-Stack Development",
      period: "2024",
      positions: [
        {
          title: "Full-Stack Developer (Personal Projects)",
          description: [
            "Designed and shipped Dastan Hub, a full-featured MVC .NET book community platform with personalized lists, reviews, author profiles, and an admin interface.",
            "Integrated SignalR to deliver real-time notifications to all connected users whenever new books were added by admins.",
            "Strengthened end-to-end skills across C#, ASP.NET MVC, Entity Framework, SQL Server, and modern frontend patterns.",
          ],
        },
      ],
    },
    {
      company: "Machine Learning & RAG",
      period: "2024",
      positions: [
        {
          title: "AI / ML Developer",
          description: [
            "Built a Retrieval-Augmented Generation app that ingests web pages with LangChain, embeds chunks with Hugging Face all-MiniLM-L6-v2, stores them in Pinecone, and answers questions with Groq’s Llama-3.3-70B — complete with source citations.",
            "Built a multi-agent Researcher Agent system for company research that decomposes a research task into focused subtasks handled by collaborating agents.",
          ],
        },
      ],
    },
  ],
  avatarUrl: undefined,
};

export function Resume() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative">
          <div className="divide-y divide-gray-100">
            {resumeData.experiences.map((experience) => (
              <div
                key={experience.company}
                className="grid grid-cols-[1fr,5fr] gap-6 py-12 first:pt-0 last:pb-0 md:grid-cols-[2fr,1fr,4fr]"
              >
                <div className="hidden md:block">
                  <h3 className="text-xl font-bold">{experience.company}</h3>
                  <p className="text-sm text-gray-600">{experience.period}</p>
                </div>

                <div />

                <div className="space-y-6">
                  {experience.positions.map((position, index) => (
                    <div
                      key={`${experience.company}-${index}`}
                      className="space-y-4"
                    >
                      <h4 className="text-lg font-semibold">
                        {position.title}
                      </h4>
                      <div className="space-y-3">
                        {position.description.map((desc, i) => (
                          <p key={i} className="text-gray-600">
                            {desc}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="absolute top-0 h-full w-8 md:left-[calc(28%_-_1rem)]">
            <Timeline avatarUrl={resumeData.avatarUrl} />
          </div>
        </div>
      </div>
    </div>
  );
}
