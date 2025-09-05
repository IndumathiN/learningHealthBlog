import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Download, Database, LogOut, CheckCircle, Clock } from "lucide-react";

const Main = () => {
  const [sqlAnswer, setSqlAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check if user is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    toast({
      title: "Logged out successfully",
      description: "See you next time!",
    });
    navigate("/login");
  };

  const handleDownloadDataset = () => {
    // Simulate dataset download
    toast({
      title: "Dataset Download Started",
      description: "Your dataset is being prepared for download.",
    });
    // In a real app, this would trigger an actual file download
  };

  const handleSubmitAnswer = async () => {
    if (!sqlAnswer.trim()) {
      toast({
        title: "Please enter your SQL query",
        description: "The answer field cannot be empty.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    setShowResult(false);

    // Simulate API call to check answer
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setShowResult(true);

    toast({
      title: "Answer submitted!",
      description: "Check the results below.",
    });
  };

  const correctAnswer = `SELECT 
  u.name,
  u.email,
  COUNT(o.id) as total_orders,
  SUM(o.amount) as total_spent
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.created_at >= '2023-01-01'
GROUP BY u.id, u.name, u.email
HAVING COUNT(o.id) > 0
ORDER BY total_spent DESC
LIMIT 10;`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-muted/30">
      {/* Header */}
      <header className="border-b border-border/50 bg-surface/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Database className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold">SQL Challenge Platform</h1>
                <p className="text-sm text-muted-foreground">Practice & Improve</p>
              </div>
            </div>
            <Button 
              onClick={handleLogout}
              variant="ghost" 
              size="sm"
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Column - Challenge */}
          <div className="space-y-6">
            {/* Dataset Download */}
            <Card className="card-professional">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Download className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-semibold">Dataset</h2>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Download the practice dataset to work with locally or reference the schema.
                </p>
                <Button 
                  onClick={handleDownloadDataset}
                  className="btn-hero"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Dataset
                </Button>
              </CardContent>
            </Card>

            {/* Challenge Question */}
            <Card className="card-professional">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Challenge Question</h2>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    Medium
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
                  <h3 className="font-medium mb-3">Top Customer Analysis</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Write a SQL query to find the top 10 customers by total spending. 
                    Include their name, email, total number of orders, and total amount spent.
                    Only include customers who joined in 2023 and have placed at least one order.
                    Order the results by total spending in descending order.
                  </p>
                </div>
                
                <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
                  <h4 className="font-medium text-accent mb-2">Tables Available:</h4>
                  <div className="text-sm space-y-1 text-muted-foreground">
                    <div><code className="bg-muted px-2 py-1 rounded text-xs">users</code> - id, name, email, created_at</div>
                    <div><code className="bg-muted px-2 py-1 rounded text-xs">orders</code> - id, user_id, amount, created_at</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Answer Submission */}
          <div className="space-y-6">
            <Card className="card-professional">
              <CardHeader>
                <h2 className="text-lg font-semibold">Your SQL Answer</h2>
                <p className="text-muted-foreground">Write your query below and submit for evaluation.</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="SELECT * FROM ..."
                  value={sqlAnswer}
                  onChange={(e) => setSqlAnswer(e.target.value)}
                  className="min-h-[200px] font-mono text-sm input-professional"
                />
                
                <Button 
                  onClick={handleSubmitAnswer}
                  className="w-full btn-hero font-semibold py-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Evaluating...
                    </>
                  ) : (
                    "Submit Answer"
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Results */}
            {showResult && (
              <Card className="card-professional border-accent/30">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <h2 className="text-lg font-semibold text-accent">Results & Feedback</h2>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
                    <h3 className="font-medium text-accent mb-2">Status: Answer Received!</h3>
                    <p className="text-sm text-muted-foreground">
                      Great job! Your query has been evaluated. Here's the expected solution:
                    </p>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
                    <h4 className="font-medium mb-3">Correct Answer:</h4>
                    <pre className="text-xs bg-surface rounded border p-3 overflow-x-auto font-mono">
                      {correctAnswer}
                    </pre>
                  </div>
                  
                  <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                    <h4 className="font-medium text-primary mb-2">Key Points:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Used LEFT JOIN to include all users</li>
                      <li>• Added WHERE clause for 2023 customers</li>
                      <li>• Used HAVING to filter customers with orders</li>
                      <li>• Properly grouped and ordered results</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;