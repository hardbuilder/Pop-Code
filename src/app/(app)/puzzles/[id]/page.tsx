
"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { puzzleData } from "@/lib/mock-data";
import { Code, Play, Terminal, Zap } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb } from "lucide-react";
import { notFound, useParams } from "next/navigation";

const blockColors: { [key: string]: string } = {
  print: "bg-blue-500",
  if: "bg-green-500",
  else: "bg-green-500",
  for: "bg-orange-500",
  def: "bg-purple-500",
  greet: "bg-purple-500",
  "=": "bg-pink-500",
};

const getBlockColor = (name: string) => {
    const trimmedName = name.trim();
    if (trimmedName.startsWith('print')) return blockColors.print;
    if (trimmedName.startsWith('if')) return blockColors.if;
    if (trimmedName.startsWith('else')) return blockColors.else;
    if (trimmedName.startsWith('for')) return blockColors.for;
    if (trimmedName.startsWith('def')) return blockColors.def;
    if (trimmedName.startsWith('greet')) return blockColors.greet;
    if (trimmedName.includes('=')) return blockColors['='];
    return "bg-gray-500";
}


const Block = ({ name, onClick }: { name: string; onClick: (name: string) => void }) => {
  const color = getBlockColor(name);
  return (
    <div
      onClick={() => onClick(name)}
      className={`flex items-center gap-2 p-2 mb-2 rounded-md text-white font-mono text-sm shadow-md cursor-pointer ${color}`}
    >
      <Zap className="h-5 w-5" />
      <pre className="whitespace-pre-wrap">{name}</pre>
    </div>
  );
};

export default function PuzzlePage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const [showCode, setShowCode] = useState(false);
  const [output, setOutput] = useState("");
  const puzzle = puzzleData[id];

  const [availableBlocks, setAvailableBlocks] = useState(puzzle ? puzzle.blocks : []);
  const [workspaceBlocks, setWorkspaceBlocks] = useState<string[]>([]);
  
  // This is a common pattern to avoid SSR issues with drag and drop libraries
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!puzzle && isClient) {
    notFound();
  }
  
  const normalizeCode = useCallback((code: string) => {
    // Remove all whitespace and newlines
    return code.replace(/\s/g, "");
  }, []);

  const handleRun = () => {
    setOutput("");
    const workspaceCode = workspaceBlocks.join('\n');
    const isCorrect = normalizeCode(workspaceCode) === normalizeCode(puzzle.solutionCode);

    if(isCorrect) {
        const lines = puzzle.runOutput.split('\n');
        let currentOutput = "";
        lines.forEach((line, index) => {
            setTimeout(() => {
                currentOutput += (index > 0 ? '\n' : '') + line;
                setOutput(currentOutput);
            }, (index + 1) * 300);
        });
    } else {
        setOutput("> Incorrect solution. Try again!");
    }
  };
  
  const handleBlockClick = (blockName: string) => {
    setAvailableBlocks(prev => prev.filter(b => b !== blockName));
    setWorkspaceBlocks(prev => [...prev, blockName]);
  };
  
  const handleWorkspaceBlockClick = (blockName: string, index: number) => {
    setWorkspaceBlocks(prev => prev.filter((_, i) => i !== index));
    setAvailableBlocks(prev => [...prev, blockName].sort((a,b) => puzzle.blocks.indexOf(a) - puzzle.blocks.indexOf(b)));
  };

  if (!isClient || !puzzle) {
    return null; // or a loading spinner
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">{puzzle.title}</h1>
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>Goal</AlertTitle>
            <AlertDescription>{puzzle.goal}</AlertDescription>
          </Alert>
        </div>
        <div className="grid md:grid-cols-[250px_1fr] gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Blocks</CardTitle>
            </CardHeader>
            <CardContent className="p-2 min-h-[200px]">
              {availableBlocks.map((name) => (
                <Block name={name} onClick={handleBlockClick} key={name} />
              ))}
            </CardContent>
          </Card>

          <Card className="min-h-[300px] flex flex-col">
             <CardHeader>
                <CardTitle className="text-lg">Workspace</CardTitle>
              </CardHeader>
            <CardContent
              className={`p-4 m-6 mt-0 border-2 border-dashed rounded-lg flex-grow flex flex-col text-muted-foreground gap-2 transition-colors`}
            >
                {workspaceBlocks.length === 0 ? (
                    <p className="text-center m-auto">Tap blocks to build your code.</p>
                ) : (
                    workspaceBlocks.map((name, index) => {
                        const color = getBlockColor(name);
                        return (
                            <div
                                key={`${name}-${index}`}
                                onClick={() => handleWorkspaceBlockClick(name, index)}
                                className={`flex items-center gap-2 p-2 rounded-md text-white font-mono text-sm shadow-md cursor-pointer ${color}`}>
                               <pre className="whitespace-pre-wrap">{name}</pre>
                            </div>
                        )
                    })
                )}
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Terminal /> Console
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-900 text-white font-mono text-sm rounded-md p-4 h-48 overflow-y-auto">
              <pre>{output ? `> ${output}` : "> Press 'Run' to see output"}</pre>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button onClick={handleRun} className="w-full">
            <Play className="mr-2 h-4 w-4" /> Run
          </Button>
          <Button
            onClick={() => setShowCode(!showCode)}
            variant="secondary"
            className="w-full"
          >
            <Code className="mr-2 h-4 w-4" />{" "}
            {showCode ? "Hide Code" : "Show Code"}
          </Button>
        </div>

        {showCode && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                Solution Code
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-900 text-white font-mono text-sm rounded-md p-4">
                <pre>
                  <code>{puzzle.solutionCode}</code>
                </pre>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
