import React, { useState, useEffect } from 'react';
import { BookOpen, ChevronLeft, Award, RefreshCw, LayoutGrid, List, CheckSquare, Clock, AlertTriangle, Sparkles, MessageCircleQuestion, Rocket } from 'lucide-react';
import { LESSONS, Lesson } from './types';
import { Button } from './components/Button';
import { QuestionCard } from './components/QuestionCard';
import { Chatbot } from './components/Chatbot';

type ViewState = 'HOME' | 'LESSONS_LIST' | 'QUIZ_SESSION';

interface QuizConfig {
  sourceId: string | number; // Lesson ID
  title: string;
  questions: any[];
  mode: 'PRACTICE'; 
  durationMinutes?: number;
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [quizConfig, setQuizConfig] = useState<QuizConfig | null>(null);
  
  // Quiz Session State
  const [answers, setAnswers] = useState<Record<number, string | number>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [viewMode, setViewMode] = useState<'STEP' | 'ALL'>('STEP');
  
  // Timer State (kept for future extensibility, though unused in Practice mode)
  const [timeLeft, setTimeLeft] = useState<number>(0); 

  // --- TIMER LOGIC ---
  useEffect(() => {
    if (currentView !== 'QUIZ_SESSION' || !quizConfig || isSubmitted) return;
    // Practice mode typically doesn't auto-submit, but we keep the hook structure clean
    if (timeLeft <= 0 && quizConfig.mode === 'PRACTICE') return; 

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, currentView, isSubmitted, quizConfig]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // --- NAVIGATION HELPERS ---

  const startLesson = (lesson: Lesson) => {
    setQuizConfig({
      sourceId: lesson.id,
      title: lesson.title,
      questions: lesson.questions,
      mode: 'PRACTICE'
    });
    resetQuiz();
    setCurrentView('QUIZ_SESSION');
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setIsSubmitted(false);
    setTimeLeft(0);
  };

  const goHome = () => setCurrentView('HOME');
  const goBack = () => {
    if (currentView === 'QUIZ_SESSION') {
       setCurrentView('LESSONS_LIST');
    } else {
      goHome();
    }
  };

  // --- QUIZ LOGIC ---

  const handleAnswer = (qId: number, value: string | number) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const calculateResults = () => {
    if (!quizConfig) return { score: 0, correctCount: 0, mcqCount: 0 };
    let correctCount = 0;
    let mcqCount = 0;

    quizConfig.questions.forEach(q => {
      if (q.type === 'MCQ') {
        mcqCount++;
        if (answers[q.id] === q.correctOptionIndex) {
          correctCount++;
        }
      }
    });
    
    // Scale to 10. Only MCQs are auto-graded.
    const score = mcqCount === 0 ? 0 : ((correctCount / mcqCount) * 10).toFixed(1);
    return { score, correctCount, mcqCount };
  };

  const getUnansweredCount = () => {
    if (!quizConfig) return 0;
    return quizConfig.questions.length - Object.keys(answers).length;
  };

  const handleSubmit = () => {
    const unanswered = getUnansweredCount();
    let message = "Bạn có chắc chắn muốn nộp bài không?";
    
    if (unanswered > 0) {
      message = `Bạn còn ${unanswered} câu chưa làm. Bạn có chắc chắn muốn nộp bài và kết thúc không?`;
    }

    if (confirm(message)) {
      setIsSubmitted(true);
      setViewMode('ALL'); // Show all results after submit
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // --- SUB-COMPONENTS RENDER ---

  const renderHome = () => (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-8">
      <header className="text-center mb-10 animate-fadeIn">
        <div className="inline-block bg-white px-4 py-1 rounded-full shadow-sm border border-blue-100 mb-4">
           <span className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-wide">
             <Rocket className="w-4 h-4" /> KHTN không khó - Có thầy Hiếu lo
           </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mb-4 tracking-tight leading-tight">
          LỚP HỌC TRUYỀN CẢM HỨNG<br/>KHTN THẦY HIẾU
        </h1>
        <p className="text-gray-600 text-xl md:text-2xl font-light italic">
          "Học Vui - Hiểu Sâu - Điểm Ngầu! 🚀"
        </p>
      </header>

      <div className="flex justify-center w-full max-w-5xl">
        {/* Card Ôn Luyện - Centered */}
        <div 
          onClick={() => setCurrentView('LESSONS_LIST')}
          className="group relative bg-white rounded-[2rem] p-10 shadow-xl hover:shadow-2xl transition-all cursor-pointer border-2 border-transparent hover:border-blue-400 overflow-hidden transform hover:-translate-y-1 w-full max-w-2xl"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100 rounded-bl-[100px] -mr-8 -mt-8 opacity-50 group-hover:scale-110 transition-transform"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-inner">
              <BookOpen className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-3 group-hover:text-blue-600">Ôn Luyện Theo Bài</h2>
            <p className="text-gray-500 mb-6 text-lg">55 bài học thú vị với hệ thống câu hỏi trắc nghiệm và tự luận đang chờ em khám phá. Học kiến thức mới mỗi ngày!</p>
            <Button variant="primary" size="lg" className="rounded-full shadow-blue-200">
              Bắt đầu ngay <ChevronLeft className="w-5 h-5 rotate-180 ml-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* AI Assistant Highlight */}
      <div className="mt-12 w-full max-w-3xl bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2rem] p-1 shadow-lg animate-pulse-slow">
        <div className="bg-white/10 backdrop-blur-sm rounded-[1.8rem] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white text-center md:text-left flex-1">
            <h3 className="text-2xl font-bold mb-2 flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-6 h-6 text-yellow-300" />
              Gặp khó khăn? Có thầy Hiếu đây!
            </h3>
            <p className="text-indigo-100">
              Trợ lý ảo AI thông minh sẵn sàng giải đáp mọi thắc mắc 24/7. 
              <br className="hidden md:block" />
              Vừa làm bài, vừa trò chuyện để hiểu sâu nhớ lâu nhé!
            </p>
          </div>
          <div className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold shadow-lg flex items-center gap-2 animate-bounce">
            <MessageCircleQuestion className="w-5 h-5" />
            Bấm vào góc phải bên dưới 👇
          </div>
        </div>
      </div>
    </div>
  );

  const renderLessonList = () => (
    <div className="max-w-6xl mx-auto pt-8 px-4 pb-20 min-h-screen">
      <div className="flex items-center mb-8 bg-white p-4 rounded-2xl shadow-sm border border-blue-50">
        <Button onClick={goHome} variant="outline" size="sm" className="mr-4 rounded-full w-10 h-10 p-0 !flex items-center justify-center hover:bg-blue-50 hover:text-blue-600 border-gray-200">
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Kho Bài Học</h2>
          <p className="text-gray-500 text-sm">Chọn bài học để bắt đầu ôn luyện nào!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {LESSONS.map((lesson) => (
          <div 
            key={lesson.id}
            onClick={() => startLesson(lesson)}
            className="group bg-white p-5 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-400 cursor-pointer transition-all flex items-center gap-4 transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              {lesson.id}
            </div>
            <span className="font-bold text-gray-700 line-clamp-2 group-hover:text-blue-700">{lesson.title}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderQuizSession = () => {
    if (!quizConfig) return null;

    const currentQuestion = quizConfig.questions[currentQuestionIndex];
    const { score, correctCount, mcqCount } = calculateResults();
    const isLastQuestion = currentQuestionIndex === quizConfig.questions.length - 1;
    const isFirstQuestion = currentQuestionIndex === 0;
    
    return (
      <div className="max-w-4xl mx-auto pt-2 px-4 pb-24 min-h-screen flex flex-col">
        {/* Sticky Header */}
        <div className="sticky top-4 z-20 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-white/50 mb-6 flex justify-between items-center transition-all">
          <div className="flex items-center gap-3">
             <Button onClick={goBack} variant="outline" size="sm" className="rounded-full w-9 h-9 p-0 !flex items-center justify-center border-gray-200 hover:bg-gray-100">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="hidden md:block">
              <h3 className="font-bold text-gray-800 truncate max-w-[200px] md:max-w-md text-lg">{quizConfig.title}</h3>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-xl p-1 border border-gray-200">
              <button 
                onClick={() => setViewMode('STEP')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'STEP' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                title="Chế độ từng câu"
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('ALL')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'ALL' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                title="Chế độ toàn bộ"
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {isSubmitted ? (
               <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-extrabold flex items-center gap-2 border border-green-200">
                 <Award className="w-5 h-5" />
                 {score}/10
               </div>
            ) : (
              <Button onClick={handleSubmit} variant="primary" size="sm" className="shadow-lg shadow-blue-200/50">
                <CheckSquare className="w-4 h-4" /> <span className="hidden sm:inline">Nộp bài</span>
              </Button>
            )}
          </div>
        </div>

        {/* Results Banner if Submitted */}
        {isSubmitted && (
          <div className="bg-white rounded-[2rem] p-8 border border-gray-100 mb-8 text-center shadow-xl animate-fadeIn relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-blue-500"></div>
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-indigo-100 to-blue-100 p-5 rounded-full shadow-inner">
                <Award className="w-16 h-16 text-indigo-600" />
              </div>
            </div>
            
            <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Kết quả làm bài</h2>
            <p className="text-gray-500 mb-6 italic">"Thắng không kiêu, bại không nản. Cố gắng lên em nhé!"</p>
            
            <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-16 my-8">
              <div className="text-center bg-blue-50 p-4 rounded-2xl min-w-[150px]">
                <p className="text-blue-600 text-sm font-bold uppercase tracking-wide mb-1">Điểm Trắc nghiệm</p>
                <p className="text-5xl font-black text-blue-600">{score}</p>
              </div>
              <div className="text-center bg-green-50 p-4 rounded-2xl min-w-[150px]">
                <p className="text-green-600 text-sm font-bold uppercase tracking-wide mb-1">Số câu đúng</p>
                <p className="text-5xl font-black text-green-600">{correctCount}<span className="text-2xl text-green-400 font-medium">/{mcqCount}</span></p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-sm text-amber-800 inline-flex items-center gap-3 mx-auto max-w-lg">
              <AlertTriangle className="w-6 h-6 flex-shrink-0" />
              <span className="text-left">Lưu ý: Điểm số trên chỉ tính phần Trắc nghiệm. Phần Tự luận em hãy tự đối chiếu hoặc nhờ thầy cô chấm nhé!</span>
            </div>

            <div className="flex justify-center">
              <Button onClick={resetQuiz} variant="secondary" className="px-8 py-3 rounded-full text-lg">
                <RefreshCw className="w-5 h-5" /> Làm lại bài này
              </Button>
            </div>
          </div>
        )}

        {/* Content */}
        {viewMode === 'STEP' ? (
          <div className="flex-grow flex flex-col">
            <QuestionCard 
              key={currentQuestion.id} // Re-mount on change to reset local state
              question={currentQuestion}
              index={currentQuestionIndex}
              userAnswer={answers[currentQuestion.id]}
              onAnswerChange={(val) => handleAnswer(currentQuestion.id, val)}
              isReviewMode={isSubmitted}
              allowImmediateCheck={quizConfig.mode === 'PRACTICE'}
            />
            
            <div className="flex justify-between mt-auto pt-6">
              <Button 
                onClick={() => setCurrentQuestionIndex(p => Math.max(0, p - 1))}
                disabled={isFirstQuestion}
                variant="outline"
                className="w-32 rounded-full"
              >
                Quay lại
              </Button>
              <span className="flex items-center font-bold text-gray-400 bg-white px-4 py-1 rounded-full shadow-sm border border-gray-100">
                {currentQuestionIndex + 1} / {quizConfig.questions.length}
              </span>
              <Button 
                onClick={() => setCurrentQuestionIndex(p => Math.min(quizConfig.questions.length - 1, p + 1))}
                disabled={isLastQuestion}
                variant="primary"
                className="w-32 rounded-full"
              >
                Tiếp tục
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-12">
            {quizConfig.questions.map((q, idx) => (
              <QuestionCard 
                key={q.id}
                question={q}
                index={idx}
                userAnswer={answers[q.id]}
                onAnswerChange={(val) => handleAnswer(q.id, val)}
                isReviewMode={isSubmitted}
                allowImmediateCheck={quizConfig.mode === 'PRACTICE'}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-50 text-gray-800 font-sans selection:bg-indigo-200 selection:text-indigo-900">
      {currentView === 'HOME' && renderHome()}
      {currentView === 'LESSONS_LIST' && renderLessonList()}
      {currentView === 'QUIZ_SESSION' && renderQuizSession()}
      <Chatbot />
    </div>
  );
};

export default App;