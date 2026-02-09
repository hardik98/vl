import { useState } from 'react';
import {
    Play, Code2, Sparkles, Zap, Target, BookOpen, Award,
    Check, X, Lock, ChevronDown, Twitter, Github, Linkedin,
    Copy, CheckCircle2
} from 'lucide-react';

function App() {
    const [activeDemo, setActiveDemo] = useState('eventloop');
    const [expandedModule, setExpandedModule] = useState(null);
    const [copiedCode, setCopiedCode] = useState(null);

    // Event Loop Demo State
    const [eventLoopState, setEventLoopState] = useState({
        running: false,
        step: 0,
        callStack: [],
        taskQueue: [],
        microtaskQueue: [],
        output: []
    });

    // Closure Demo State
    const [closureState, setClosureState] = useState({
        highlightedVar: null,
        showInner: false,
        count: 0
    });

    // Promise Demo State
    const [promiseState, setPromiseState] = useState({
        status: 'idle',
        currentStep: 0
    });

    // Event Loop Demo Logic
    const runEventLoop = () => {
        setEventLoopState({ running: true, step: 0, callStack: [], taskQueue: [], microtaskQueue: [], output: [] });

        const steps = [
            { callStack: ['console.log("Start")'], taskQueue: [], microtaskQueue: [], output: ['Start'] },
            { callStack: [], taskQueue: ['setTimeout callback'], microtaskQueue: [], output: ['Start'] },
            { callStack: [], taskQueue: ['setTimeout callback'], microtaskQueue: ['Promise callback'], output: ['Start'] },
            { callStack: ['console.log("End")'], taskQueue: ['setTimeout callback'], microtaskQueue: ['Promise callback'], output: ['Start', 'End'] },
            { callStack: [], taskQueue: ['setTimeout callback'], microtaskQueue: ['Promise callback'], output: ['Start', 'End'] },
            { callStack: ['Promise callback'], taskQueue: ['setTimeout callback'], microtaskQueue: [], output: ['Start', 'End'] },
            { callStack: [], taskQueue: ['setTimeout callback'], microtaskQueue: [], output: ['Start', 'End', 'Promise'] },
            { callStack: ['setTimeout callback'], taskQueue: [], microtaskQueue: [], output: ['Start', 'End', 'Promise'] },
            { callStack: [], taskQueue: [], microtaskQueue: [], output: ['Start', 'End', 'Promise', 'Timeout'] }
        ];

        let currentStep = 0;
        const interval = setInterval(() => {
            if (currentStep < steps.length) {
                setEventLoopState(prev => ({
                    ...prev,
                    step: currentStep + 1,
                    ...steps[currentStep]
                }));
                currentStep++;
            } else {
                clearInterval(interval);
                setEventLoopState(prev => ({ ...prev, running: false }));
            }
        }, 1000);
    };

    const resetEventLoop = () => {
        setEventLoopState({ running: false, step: 0, callStack: [], taskQueue: [], microtaskQueue: [], output: [] });
    };

    // Closure Demo Logic
    const runClosure = () => {
        setClosureState(prev => ({
            ...prev,
            showInner: true,
            count: prev.count + 1
        }));
        setTimeout(() => setClosureState(prev => ({ ...prev, highlightedVar: 'count' })), 500);
        setTimeout(() => setClosureState(prev => ({ ...prev, highlightedVar: null })), 2000);
    };

    // Promise Demo Logic
    const runPromise = (action) => {
        setPromiseState({ status: 'pending', currentStep: 1 });

        setTimeout(() => {
            setPromiseState({ status: action, currentStep: 2 });
            setTimeout(() => {
                setPromiseState({ status: action, currentStep: 3 });
            }, 800);
        }, 1000);
    };

    const resetPromise = () => {
        setPromiseState({ status: 'idle', currentStep: 0 });
    };

    // Copy to clipboard
    const copyCode = (code, id) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(id);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    // Code examples
    const eventLoopCode = `console.log('Start');
setTimeout(() => console.log('Timeout'), 0);
Promise.resolve().then(() => console.log('Promise'));
console.log('End');`;

    const closureCode = `function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  }
}
const counter = outer();`;

    const promiseCode = `fetch('/api/data')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));`;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-x-hidden">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-cyan-500/5 rounded-full blur-3xl"></div>
            </div>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
                <div className="max-w-6xl mx-auto text-center relative z-10">
                    {/* Floating Code Elements */}
                    <div className="absolute top-0 left-10 text-6xl opacity-20 animate-float">{'{'}</div>
                    <div className="absolute top-20 right-20 text-5xl opacity-20 animate-float-delayed">{'('}</div>
                    <div className="absolute bottom-40 left-20 text-4xl opacity-20 animate-float">{'=>'}</div>
                    <div className="absolute bottom-20 right-10 text-5xl opacity-20 animate-float-delayed">{'}'}</div>

                    <div className="inline-block mb-6">
                        <span className="bg-gradient-to-r from-purple-500 to-cyan-500 text-transparent bg-clip-text text-xl font-semibold px-6 py-2 border border-purple-500/30 rounded-full backdrop-blur-sm">
                            ✨ Launch Special: 47% Off
                        </span>
                    </div>

                    <h1 className="text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 text-transparent bg-clip-text leading-tight">
                        See JavaScript<br />Think
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                        Master JavaScript through stunning visualizations and interactive animations.
                        Watch concepts come alive before your eyes.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                        <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-lg shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/80 transform hover:scale-105 transition-all duration-300 overflow-hidden">
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                <Sparkles className="w-5 h-5" />
                                Start Learning Free
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>

                        <button className="px-8 py-4 bg-white/10 backdrop-blur-md rounded-xl font-semibold text-lg border border-white/20 hover:bg-white/20 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                            <Play className="w-5 h-5" />
                            Watch Demo
                        </button>
                    </div>

                    {/* Stats Bar */}
                    <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-sm bg-white/5 backdrop-blur-xl rounded-2xl px-8 py-6 border border-white/10 max-w-2xl mx-auto">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-gray-300">10,000+ learners</span>
                        </div>
                        <div className="hidden sm:block w-px h-6 bg-white/20"></div>
                        <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-yellow-400" />
                            <span className="text-gray-300">95% completion rate</span>
                        </div>
                        <div className="hidden sm:block w-px h-6 bg-white/20"></div>
                        <div className="flex items-center gap-2">
                            <span className="text-yellow-400">★★★★★</span>
                            <span className="text-gray-300">4.9 rating</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Demos Section */}
            <section className="relative py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                            Experience Visual Learning
                        </h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            See abstract concepts transform into clear, interactive animations
                        </p>
                    </div>

                    {/* Demo Tabs */}
                    <div className="flex flex-wrap gap-4 justify-center mb-12">
                        <button
                            onClick={() => setActiveDemo('eventloop')}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeDemo === 'eventloop'
                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-purple-500/50'
                                    : 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                                }`}
                        >
                            Event Loop
                        </button>
                        <button
                            onClick={() => setActiveDemo('closure')}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeDemo === 'closure'
                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-purple-500/50'
                                    : 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                                }`}
                        >
                            Closures
                        </button>
                        <button
                            onClick={() => setActiveDemo('promise')}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeDemo === 'promise'
                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-purple-500/50'
                                    : 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                                }`}
                        >
                            Promises
                        </button>
                    </div>

                    {/* Event Loop Visualizer */}
                    {activeDemo === 'eventloop' && (
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
                                <Zap className="text-yellow-400" />
                                Event Loop Visualizer
                            </h3>

                            <div className="grid lg:grid-cols-2 gap-8">
                                {/* Code Block */}
                                <div className="space-y-4">
                                    <div className="relative">
                                        <pre className="bg-slate-900/80 rounded-xl p-6 overflow-x-auto border border-purple-500/30">
                                            <code className="text-sm font-mono text-gray-300">{eventLoopCode}</code>
                                        </pre>
                                        <button
                                            onClick={() => copyCode(eventLoopCode, 'eventloop')}
                                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                                        >
                                            {copiedCode === 'eventloop' ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>

                                    <div className="flex gap-3">
                                        <button
                                            onClick={runEventLoop}
                                            disabled={eventLoopState.running}
                                            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            <Play className="w-5 h-5" />
                                            Run Code
                                        </button>
                                        <button
                                            onClick={resetEventLoop}
                                            className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all"
                                        >
                                            Reset
                                        </button>
                                    </div>

                                    {/* Output Console */}
                                    <div className="bg-slate-900/80 rounded-xl p-4 border border-white/10">
                                        <div className="text-xs text-gray-400 mb-2">Console Output:</div>
                                        <div className="space-y-1 font-mono text-sm">
                                            {eventLoopState.output.map((line, i) => (
                                                <div key={i} className="text-green-400 animate-fade-in">
                                                    &gt; {line}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Visualization */}
                                <div className="space-y-4">
                                    <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl p-6 border border-blue-500/30">
                                        <div className="text-sm font-semibold mb-3 text-blue-300">Call Stack</div>
                                        <div className="min-h-[80px] space-y-2">
                                            {eventLoopState.callStack.map((item, i) => (
                                                <div key={i} className="bg-blue-500 px-4 py-3 rounded-lg font-mono text-sm shadow-lg animate-slide-in">
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-500/30">
                                        <div className="text-sm font-semibold mb-3 text-purple-300">Microtask Queue</div>
                                        <div className="min-h-[60px] flex gap-2">
                                            {eventLoopState.microtaskQueue.map((item, i) => (
                                                <div key={i} className="bg-purple-500 px-4 py-2 rounded-lg font-mono text-xs shadow-lg animate-slide-in">
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-xl p-6 border border-cyan-500/30">
                                        <div className="text-sm font-semibold mb-3 text-cyan-300">Task Queue</div>
                                        <div className="min-h-[60px] flex gap-2">
                                            {eventLoopState.taskQueue.map((item, i) => (
                                                <div key={i} className="bg-cyan-500 px-4 py-2 rounded-lg font-mono text-xs shadow-lg animate-slide-in">
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {eventLoopState.running && (
                                        <div className="text-center">
                                            <div className="inline-flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-full border border-yellow-500/30">
                                                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                                                <span className="text-sm text-yellow-300">Event Loop Running...</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Closure Explorer */}
                    {activeDemo === 'closure' && (
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
                                <Code2 className="text-purple-400" />
                                Closure Explorer
                            </h3>

                            <div className="grid lg:grid-cols-2 gap-8">
                                {/* Code Block */}
                                <div className="space-y-4">
                                    <div className="relative">
                                        <pre className="bg-slate-900/80 rounded-xl p-6 overflow-x-auto border border-purple-500/30">
                                            <code className="text-sm font-mono text-gray-300">{closureCode}</code>
                                        </pre>
                                        <button
                                            onClick={() => copyCode(closureCode, 'closure')}
                                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                                        >
                                            {copiedCode === 'closure' ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>

                                    <button
                                        onClick={runClosure}
                                        className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Play className="w-5 h-5" />
                                        Execute counter()
                                    </button>

                                    <div className="bg-slate-900/80 rounded-xl p-4 border border-white/10">
                                        <div className="text-xs text-gray-400 mb-2">Return Value:</div>
                                        <div className="text-2xl font-mono text-green-400">
                                            {closureState.count > 0 ? closureState.count : '—'}
                                        </div>
                                    </div>

                                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                                        <div className="text-sm text-blue-300">
                                            💡 <strong>Tip:</strong> The inner function "closes over" the count variable from outer scope.
                                        </div>
                                    </div>
                                </div>

                                {/* Visualization */}
                                <div className="space-y-4">
                                    {/* Outer Scope */}
                                    <div className={`bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-xl p-6 border-2 transition-all ${closureState.highlightedVar === 'count' ? 'border-yellow-400 shadow-lg shadow-yellow-400/50' : 'border-indigo-500/50'
                                        }`}>
                                        <div className="text-sm font-semibold mb-4 text-indigo-300">Outer Scope</div>
                                        <div className="space-y-3">
                                            <div className={`bg-indigo-600 px-4 py-3 rounded-lg font-mono text-sm transition-all ${closureState.highlightedVar === 'count' ? 'ring-2 ring-yellow-400 scale-105' : ''
                                                }`}>
                                                count: <span className="text-yellow-300">{closureState.count}</span>
                                            </div>

                                            {/* Inner Scope */}
                                            {closureState.showInner && (
                                                <div className="ml-6 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-xl p-4 border-2 border-purple-500/50 animate-slide-in">
                                                    <div className="text-xs font-semibold mb-3 text-purple-200">Inner Function Scope</div>
                                                    <div className="bg-purple-600 px-3 py-2 rounded-lg font-mono text-xs">
                                                        return count++
                                                    </div>
                                                    <div className="mt-3 text-xs text-purple-200 flex items-start gap-2">
                                                        <div className="w-4 h-4 mt-0.5">🔒</div>
                                                        <div>Captures outer count variable</div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="bg-slate-800/50 rounded-xl p-4 border border-white/10 space-y-2 text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                                            <span className="text-gray-300">Outer function scope</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                                            <span className="text-gray-300">Inner function scope (closure)</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                            <span className="text-gray-300">Captured variable</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Promise States */}
                    {activeDemo === 'promise' && (
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
                                <Target className="text-cyan-400" />
                                Promise States & Flow
                            </h3>

                            <div className="grid lg:grid-cols-2 gap-8">
                                {/* Code Block */}
                                <div className="space-y-4">
                                    <div className="relative">
                                        <pre className="bg-slate-900/80 rounded-xl p-6 overflow-x-auto border border-purple-500/30">
                                            <code className="text-sm font-mono text-gray-300">{promiseCode}</code>
                                        </pre>
                                        <button
                                            onClick={() => copyCode(promiseCode, 'promise')}
                                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                                        >
                                            {copiedCode === 'promise' ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>

                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => runPromise('fulfilled')}
                                            disabled={promiseState.status === 'pending'}
                                            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            ✓ Resolve
                                        </button>
                                        <button
                                            onClick={() => runPromise('rejected')}
                                            disabled={promiseState.status === 'pending'}
                                            className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            ✗ Reject
                                        </button>
                                    </div>

                                    <button
                                        onClick={resetPromise}
                                        className="w-full px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all"
                                    >
                                        Reset
                                    </button>
                                </div>

                                {/* Visualization */}
                                <div className="space-y-6">
                                    {/* Promise States */}
                                    <div className="grid grid-cols-3 gap-3">
                                        <div className={`p-4 rounded-xl border-2 text-center transition-all ${promiseState.status === 'idle' || promiseState.status === 'pending'
                                                ? 'bg-yellow-500/20 border-yellow-500 shadow-lg shadow-yellow-500/50 scale-105'
                                                : 'bg-white/5 border-white/10'
                                            }`}>
                                            <div className="text-2xl mb-2">⏳</div>
                                            <div className="text-xs font-semibold">PENDING</div>
                                        </div>

                                        <div className={`p-4 rounded-xl border-2 text-center transition-all ${promiseState.status === 'fulfilled'
                                                ? 'bg-green-500/20 border-green-500 shadow-lg shadow-green-500/50 scale-105'
                                                : 'bg-white/5 border-white/10'
                                            }`}>
                                            <div className="text-2xl mb-2">✓</div>
                                            <div className="text-xs font-semibold">FULFILLED</div>
                                        </div>

                                        <div className={`p-4 rounded-xl border-2 text-center transition-all ${promiseState.status === 'rejected'
                                                ? 'bg-red-500/20 border-red-500 shadow-lg shadow-red-500/50 scale-105'
                                                : 'bg-white/5 border-white/10'
                                            }`}>
                                            <div className="text-2xl mb-2">✗</div>
                                            <div className="text-xs font-semibold">REJECTED</div>
                                        </div>
                                    </div>

                                    {/* Flow Diagram */}
                                    <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10">
                                        <div className="space-y-4">
                                            <div className={`flex items-center gap-3 transition-all ${promiseState.currentStep >= 1 ? 'opacity-100' : 'opacity-30'
                                                }`}>
                                                <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center font-mono text-sm shrink-0">
                                                    fetch
                                                </div>
                                                <div className="text-sm">
                                                    {promiseState.currentStep >= 1 && promiseState.status === 'pending' && (
                                                        <div className="animate-pulse">Making request...</div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className={`ml-6 border-l-2 h-8 transition-colors ${promiseState.currentStep >= 2 ? 'border-green-500' : 'border-white/20'
                                                }`}></div>

                                            <div className={`flex items-center gap-3 transition-all ${promiseState.currentStep >= 2 ? 'opacity-100' : 'opacity-30'
                                                }`}>
                                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-sm shrink-0 ${promiseState.status === 'fulfilled' ? 'bg-green-500' : 'bg-red-500'
                                                    }`}>
                                                    .then
                                                </div>
                                                <div className="text-sm">
                                                    {promiseState.currentStep >= 2 && promiseState.status === 'fulfilled' && (
                                                        <div className="text-green-400 animate-fade-in">Parse JSON...</div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className={`ml-6 border-l-2 h-8 transition-colors ${promiseState.currentStep >= 3 ? 'border-green-500' : 'border-white/20'
                                                }`}></div>

                                            <div className={`flex items-center gap-3 transition-all ${promiseState.currentStep >= 3 ? 'opacity-100' : 'opacity-30'
                                                }`}>
                                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xs shrink-0 ${promiseState.status === 'fulfilled' ? 'bg-green-500' :
                                                        promiseState.status === 'rejected' ? 'bg-red-500' : 'bg-gray-500'
                                                    }`}>
                                                    {promiseState.status === 'rejected' ? '.catch' : '.then'}
                                                </div>
                                                <div className="text-sm">
                                                    {promiseState.currentStep >= 3 && promiseState.status === 'fulfilled' && (
                                                        <div className="text-green-400 animate-fade-in">✓ Success!</div>
                                                    )}
                                                    {promiseState.currentStep >= 3 && promiseState.status === 'rejected' && (
                                                        <div className="text-red-400 animate-fade-in">✗ Error handled</div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Features Section */}
            <section className="relative py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                            Why VisualJS Works
                        </h2>
                        <p className="text-xl text-gray-300">
                            Learning that sticks, powered by visualization
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                icon: <Sparkles className="w-8 h-8" />,
                                title: 'Visual-First Learning',
                                description: 'Every concept explained through beautiful animations and interactive diagrams',
                                color: 'from-yellow-500 to-orange-500'
                            },
                            {
                                icon: <Code2 className="w-8 h-8" />,
                                title: 'Interactive Playgrounds',
                                description: 'Write, run, and visualize code in real-time with instant feedback',
                                color: 'from-blue-500 to-cyan-500'
                            },
                            {
                                icon: <Zap className="w-8 h-8" />,
                                title: 'Step-by-Step Animations',
                                description: 'Watch code execute line by line with visual state changes',
                                color: 'from-purple-500 to-pink-500'
                            },
                            {
                                icon: <Target className="w-8 h-8" />,
                                title: 'Real-World Projects',
                                description: 'Build actual applications while learning core concepts',
                                color: 'from-green-500 to-emerald-500'
                            },
                            {
                                icon: <BookOpen className="w-8 h-8" />,
                                title: 'Comprehensive Curriculum',
                                description: 'From basics to advanced patterns, everything visually explained',
                                color: 'from-indigo-500 to-blue-500'
                            },
                            {
                                icon: <Award className="w-8 h-8" />,
                                title: 'Progress Tracking',
                                description: 'Track your journey with achievements and completion metrics',
                                color: 'from-rose-500 to-red-500'
                            }
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="group bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-4`}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Section */}
            <section className="relative py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                            Complete Curriculum
                        </h2>
                        <p className="text-xl text-gray-300">
                            20 lessons designed to transform you into a JavaScript master
                        </p>
                    </div>

                    <div className="space-y-4">
                        {[
                            {
                                module: 'Module 1: Fundamentals',
                                lessons: 8,
                                duration: '3 hours',
                                topics: ['Variables & Types', 'Functions & Scope', 'Objects & Arrays', 'Array Methods', 'This Keyword', 'Prototypes', 'Classes', 'Modules'],
                                unlocked: true
                            },
                            {
                                module: 'Module 2: Async JavaScript',
                                lessons: 6,
                                duration: '2.5 hours',
                                topics: ['Callbacks', 'Promises', 'Async/Await', 'Event Loop', 'Timers', 'Fetch API'],
                                unlocked: false
                            },
                            {
                                module: 'Module 3: DOM & Projects',
                                lessons: 6,
                                duration: '4 hours',
                                topics: ['DOM Manipulation', 'Events', 'Forms', 'Local Storage', 'Final Project 1', 'Final Project 2'],
                                unlocked: false
                            }
                        ].map((module, index) => (
                            <div
                                key={index}
                                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden"
                            >
                                <button
                                    onClick={() => setExpandedModule(expandedModule === index ? null : index)}
                                    className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${index === 0 ? 'from-blue-500 to-cyan-500' :
                                                index === 1 ? 'from-purple-500 to-pink-500' :
                                                    'from-green-500 to-emerald-500'
                                            } flex items-center justify-center font-bold text-lg`}>
                                            {index + 1}
                                        </div>
                                        <div className="text-left">
                                            <h3 className="text-xl font-bold mb-1">{module.module}</h3>
                                            <div className="flex items-center gap-4 text-sm text-gray-400">
                                                <span>{module.lessons} lessons</span>
                                                <span>•</span>
                                                <span>{module.duration}</span>
                                                {!module.unlocked && (
                                                    <>
                                                        <span>•</span>
                                                        <span className="flex items-center gap-1">
                                                            <Lock className="w-3 h-3" />
                                                            Locked
                                                        </span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronDown className={`w-6 h-6 transition-transform ${expandedModule === index ? 'rotate-180' : ''
                                        }`} />
                                </button>

                                {expandedModule === index && (
                                    <div className="px-6 pb-6 space-y-2 animate-slide-in">
                                        {module.topics.map((topic, topicIndex) => (
                                            <div
                                                key={topicIndex}
                                                className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    {module.unlocked && topicIndex < 2 ? (
                                                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                                                    ) : module.unlocked ? (
                                                        <div className="w-5 h-5 rounded-full border-2 border-white/30"></div>
                                                    ) : (
                                                        <Lock className="w-5 h-5 text-gray-500" />
                                                    )}
                                                    <span className={module.unlocked ? '' : 'text-gray-500'}>
                                                        {topic}
                                                    </span>
                                                </div>
                                                <span className="text-sm text-gray-400">
                                                    {topicIndex < 4 ? '15 min' : '20 min'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-2xl p-6">
                        <div className="flex items-start gap-3">
                            <Sparkles className="w-6 h-6 text-yellow-400 mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold mb-2">Unlock Full Access</h4>
                                <p className="text-gray-300 text-sm mb-4">
                                    Get immediate access to all 20 lessons, visual demos, and interactive projects.
                                </p>
                                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full w-1/4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                                </div>
                                <p className="text-xs text-gray-400 mt-2">You've completed 2 of 20 lessons (10%)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="relative py-20 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-4">
                            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-full">
                                🔥 Launch Special - Limited Time
                            </span>
                        </div>
                        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                            Start Learning Today
                        </h2>
                        <p className="text-xl text-gray-300">
                            Choose the plan that works for you
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Free Plan */}
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                            <h3 className="text-2xl font-bold mb-2">Free</h3>
                            <p className="text-gray-400 mb-6">Get started with the basics</p>

                            <div className="mb-8">
                                <div className="text-5xl font-bold mb-2">$0</div>
                                <div className="text-gray-400">Forever free</div>
                            </div>

                            <button className="w-full px-6 py-4 bg-white/10 backdrop-blur-md rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all mb-8">
                                Get Started Free
                            </button>

                            <div className="space-y-3">
                                {[
                                    'First 5 lessons',
                                    'Basic visualizations',
                                    'Community support',
                                    'Limited code playgrounds'
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-green-400 shrink-0" />
                                        <span className="text-gray-300">{feature}</span>
                                    </div>
                                ))}
                                {[
                                    'Advanced modules',
                                    'Interactive projects',
                                    'Downloadable resources',
                                    'Certificate'
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <X className="w-5 h-5 text-gray-600 shrink-0" />
                                        <span className="text-gray-500">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pro Plan */}
                        <div className="relative bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-8 border-2 border-purple-500/50 shadow-2xl shadow-purple-500/30">
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                                    ⚡ BEST VALUE
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold mb-2">Pro</h3>
                            <p className="text-gray-300 mb-6">Full access to everything</p>

                            <div className="mb-8">
                                <div className="flex items-baseline gap-3 mb-2">
                                    <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">$79</div>
                                    <div className="text-2xl text-gray-500 line-through">$149</div>
                                </div>
                                <div className="text-gray-400">One-time payment • Lifetime access</div>
                            </div>

                            <button className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold shadow-xl shadow-purple-500/50 hover:shadow-purple-500/80 hover:scale-105 transition-all mb-8">
                                Get Pro Access →
                            </button>

                            <div className="space-y-3">
                                {[
                                    'All 20 lessons',
                                    'All visual demos',
                                    'Interactive code playgrounds',
                                    'Real-world projects',
                                    'Downloadable resources',
                                    'Lifetime updates',
                                    'Priority support',
                                    'Certificate of completion'
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-green-400 shrink-0" />
                                        <span className="text-gray-200">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 pt-6 border-t border-white/10">
                                <div className="text-sm text-center text-gray-400">
                                    💡 47% off launch pricing • Save $70
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 text-center text-gray-400 text-sm">
                        <p>✓ 30-day money-back guarantee • ✓ Secure payment • ✓ Instant access</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative py-16 px-6 border-t border-white/10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 mb-12">
                        <div className="md:col-span-2">
                            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                                VisualJS
                            </h3>
                            <p className="text-gray-400 mb-6 max-w-sm">
                                Master JavaScript through stunning visualizations and interactive learning experiences.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                                    <Github className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                                    <Linkedin className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Product</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Curriculum</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Company</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
                        <p>© 2026 VisualJS. All rights reserved.</p>
                        <p>Built with ❤️ for visual learners</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
