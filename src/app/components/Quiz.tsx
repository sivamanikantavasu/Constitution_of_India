import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Award, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { Progress } from './ui/progress';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: 'When was the Constitution of India adopted?',
    options: ['26 January 1950', '26 November 1949', '15 August 1947', '26 January 1949'],
    correctAnswer: 1,
    explanation: 'The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950.',
    category: 'History'
  },
  {
    id: 2,
    question: 'Who is known as the "Father of the Indian Constitution"?',
    options: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Dr. B.R. Ambedkar', 'Sardar Patel'],
    correctAnswer: 2,
    explanation: 'Dr. B.R. Ambedkar was the Chairman of the Drafting Committee and is known as the Father of the Indian Constitution.',
    category: 'History'
  },
  {
    id: 3,
    question: 'Which Article deals with the Right to Equality?',
    options: ['Articles 12-18', 'Articles 14-18', 'Articles 19-22', 'Articles 23-24'],
    correctAnswer: 1,
    explanation: 'Articles 14-18 deal with the Right to Equality, including equality before law and abolition of untouchability.',
    category: 'Fundamental Rights'
  },
  {
    id: 4,
    question: 'How many Fundamental Duties are there in the Indian Constitution?',
    options: ['10', '11', '12', '9'],
    correctAnswer: 1,
    explanation: 'There are 11 Fundamental Duties listed under Article 51A of the Constitution.',
    category: 'Fundamental Duties'
  },
  {
    id: 5,
    question: 'Which part of the Constitution contains Directive Principles of State Policy?',
    options: ['Part II', 'Part III', 'Part IV', 'Part V'],
    correctAnswer: 2,
    explanation: 'Part IV (Articles 36-51) contains the Directive Principles of State Policy.',
    category: 'Constitution Framework'
  },
  {
    id: 6,
    question: 'The Preamble describes India as all of the following EXCEPT:',
    options: ['Sovereign', 'Socialist', 'Federal', 'Democratic'],
    correctAnswer: 2,
    explanation: 'The Preamble describes India as Sovereign, Socialist, Secular, Democratic, and Republic, but not as Federal.',
    category: 'Preamble'
  },
  {
    id: 7,
    question: 'Which Article is called the "Heart and Soul" of the Constitution?',
    options: ['Article 21', 'Article 32', 'Article 14', 'Article 19'],
    correctAnswer: 1,
    explanation: 'Article 32 (Right to Constitutional Remedies) was called the "Heart and Soul" of the Constitution by Dr. Ambedkar.',
    category: 'Fundamental Rights'
  },
  {
    id: 8,
    question: 'How many schedules are there in the Indian Constitution currently?',
    options: ['8', '10', '12', '14'],
    correctAnswer: 2,
    explanation: 'Currently, there are 12 schedules in the Indian Constitution.',
    category: 'Constitution Framework'
  }
];

export function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    if (!showResult) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer !== null) {
      setShowResult(true);
      if (selectedAnswer === question.correctAnswer) {
        setScore(score + 1);
      }
      setAnsweredQuestions([...answeredQuestions, currentQuestion]);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([]);
    setQuizCompleted(false);
  };

  const getScorePercentage = () => {
    return Math.round((score / quizQuestions.length) * 100);
  };

  const getScoreMessage = () => {
    const percentage = getScorePercentage();
    if (percentage >= 80) return 'Excellent! You have great knowledge of the Constitution!';
    if (percentage >= 60) return 'Good job! Keep learning more about the Constitution.';
    if (percentage >= 40) return 'Not bad! But there\'s room for improvement.';
    return 'Keep studying! The Constitution has much to offer.';
  };

  if (quizCompleted) {
    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <Card className="border-2">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-4 bg-gradient-to-br from-green-100 to-blue-100 rounded-full">
                <Award className="size-16 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-3xl">Quiz Completed!</CardTitle>
            <CardDescription className="text-lg">
              Here are your results
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-2">
              <div className="text-6xl font-bold text-green-600">
                {score}/{quizQuestions.length}
              </div>
              <p className="text-xl text-muted-foreground">Score: {getScorePercentage()}%</p>
              <p className="text-lg">{getScoreMessage()}</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-medium">Question Breakdown:</h3>
              {quizQuestions.map((q, index) => (
                <div key={q.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="flex-shrink-0">
                    {answeredQuestions.includes(index) ? (
                      <CheckCircle2 className="size-5 text-green-600" />
                    ) : (
                      <div className="size-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{q.question}</p>
                    <Badge variant="outline" className="mt-1">{q.category}</Badge>
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={handleRestart} className="w-full" size="lg">
              <RotateCcw className="size-4 mr-2" />
              Retake Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg">
          <Award className="size-8 text-orange-600" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl mb-2">Constitution Quiz</h1>
          <p className="text-muted-foreground">
            Test your knowledge about the Indian Constitution
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <Badge variant="outline">Question {currentQuestion + 1} of {quizQuestions.length}</Badge>
            <Badge>{question.category}</Badge>
          </div>
          <Progress value={progress} className="mb-4" />
          <CardTitle className="text-xl">{question.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup value={selectedAnswer?.toString()} onValueChange={(value) => handleAnswerSelect(parseInt(value))}>
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors ${
                      showCorrect ? 'border-green-500 bg-green-50' :
                      showIncorrect ? 'border-red-500 bg-red-50' :
                      isSelected ? 'border-orange-500 bg-orange-50' :
                      'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} disabled={showResult} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                    {showCorrect && <CheckCircle2 className="size-5 text-green-600" />}
                    {showIncorrect && <XCircle className="size-5 text-red-600" />}
                  </div>
                );
              })}
            </div>
          </RadioGroup>

          {showResult && (
            <Card className="border-blue-200 bg-blue-50/50">
              <CardHeader>
                <CardTitle className="text-blue-900 text-base">Explanation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-blue-800">{question.explanation}</p>
              </CardContent>
            </Card>
          )}

          <div className="flex gap-3">
            {!showResult ? (
              <Button 
                onClick={handleSubmitAnswer} 
                disabled={selectedAnswer === null}
                className="flex-1"
              >
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextQuestion} className="flex-1">
                {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'View Results'}
              </Button>
            )}
            <Button variant="outline" onClick={handleRestart}>
              <RotateCcw className="size-4 mr-2" />
              Restart
            </Button>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            Current Score: {score} / {currentQuestion + (showResult ? 1 : 0)}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
