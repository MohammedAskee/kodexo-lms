"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { useMemo } from "react";

export const description = "An interactive area chart";

const dummyEnrollmentsData = [
  { date: "2024-06-01", enrollments: 14 },
  { date: "2024-06-02", enrollments: 22 },
  { date: "2024-06-03", enrollments: 9 },
  { date: "2024-06-04", enrollments: 31 },
  { date: "2024-06-05", enrollments: 18 },
  { date: "2024-06-06", enrollments: 27 },
  { date: "2024-06-07", enrollments: 12 },
  { date: "2024-06-08", enrollments: 35 },
  { date: "2024-06-09", enrollments: 19 },
  { date: "2024-06-10", enrollments: 8 },
  { date: "2024-06-11", enrollments: 24 },
  { date: "2024-06-12", enrollments: 41 },
  { date: "2024-06-13", enrollments: 16 },
  { date: "2024-06-14", enrollments: 29 },
  { date: "2024-06-15", enrollments: 11 },
  { date: "2024-06-16", enrollments: 38 },
  { date: "2024-06-17", enrollments: 21 },
  { date: "2024-06-18", enrollments: 7 },
  { date: "2024-06-19", enrollments: 33 },
  { date: "2024-06-20", enrollments: 26 },
  { date: "2024-06-21", enrollments: 15 },
  { date: "2024-06-22", enrollments: 42 },
  { date: "2024-06-23", enrollments: 13 },
  { date: "2024-06-24", enrollments: 28 },
  { date: "2024-06-25", enrollments: 10 },
  { date: "2024-06-26", enrollments: 36 },
  { date: "2024-06-27", enrollments: 23 },
  { date: "2024-06-28", enrollments: 17 },
  { date: "2024-06-29", enrollments: 39 },
  { date: "2024-06-30", enrollments: 20 },
  { date: "2024-07-01", enrollments: 6 },
  { date: "2024-07-02", enrollments: 30 },
  { date: "2024-07-03", enrollments: 25 },
  { date: "2024-07-04", enrollments: 12 },
  { date: "2024-07-05", enrollments: 34 },
  { date: "2024-07-06", enrollments: 18 },
  { date: "2024-07-07", enrollments: 40 },
  { date: "2024-07-08", enrollments: 9 },
  { date: "2024-07-09", enrollments: 27 },
  { date: "2024-07-10", enrollments: 32 },
  { date: "2024-07-11", enrollments: 14 },
  { date: "2024-07-12", enrollments: 21 },
  { date: "2024-07-13", enrollments: 37 },
  { date: "2024-07-14", enrollments: 16 },
  { date: "2024-07-15", enrollments: 24 },
];

const chartConfig = {
  enrollments: {
    label: "Enrollments",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

interface ChartAreaInteractiveProps {
  data: {
    date: string;
    enrollments: number;
  }[];
}

export function ChartAreaInteractive({ data }: ChartAreaInteractiveProps) {
  const totalEnrollmentsNumber = useMemo(() =>
    data.reduce((acc, item) => acc + item.enrollments, 0), [data]
  );

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle className="font-semibold text-xl">Total Enrollments</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            Total number of enrollments in the last 30 days: {totalEnrollmentsNumber}
          </span>
          <span className="@[540px]/card:hidden">Last 30 days: {totalEnrollmentsNumber}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          className="aspect-auto h-62.5   w-full"
          config={chartConfig}
        >
          <BarChart
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={"preserveStartEnd"}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />

            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-37.5"
                  labelFormatter={(value) => {
                    const date = new Date(value);
                    return date.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                />
              }
            />

            <Bar dataKey={"enrollments"} fill="var(--color-enrollments)" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
