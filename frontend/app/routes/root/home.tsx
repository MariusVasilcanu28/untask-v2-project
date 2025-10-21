import React from "react";
import type { Route } from "../../+types/root";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "UnTask" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

function HomePage() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <Link to="/sign-in">
        <Button
          variant="outline"
          className="bg-blue-500 hover:bg-gray-300 text-white"
        >
          Login
        </Button>
      </Link>
      <Link to="/sign-up">
        <Button
          variant="outline"
          className="bg-blue-500 hover:bg-gray-300 text-white"
        >
          Sign Up
        </Button>
      </Link>
    </div>
  );
}

export default HomePage;
