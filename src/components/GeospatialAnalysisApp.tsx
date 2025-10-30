import React, { useState, useRef, useEffect } from 'react';

import './GeospatialAnalysisApp.css'; // Add this line
import { 
  Send, 
  MapPin, 
  Download, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  ChevronDown,
  ChevronUp,
  FileJson,
  Globe,
  Database,
  Settings,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Loader2,
  Copy,
  ExternalLink
} from 'lucide-react';

// Types
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  reasoning?: ReasoningStep[];
  results?: AnalysisResult;
}

interface ReasoningStep {
  id: string;
  step: number;
  title: string;
  description: string;
  status: 'complete' | 'processing' | 'pending';
}

interface AnalysisResult {
  suitability: 'suitable' | 'not-suitable' | 'conditional';
  score: number;
  factors: Factor[];
  datasets: Dataset[];
  workflow: string;
}

interface Factor {
  name: string;
  status: 'pass' | 'fail' | 'warning';
  value: string;
  description: string;
}

interface Dataset {
  name: string;
  source: string;
  resolution: string;
  date: string;
  url?: string;
}

interface Coordinates {
  lat: number;
  lng: number;
}

const GeospatialAnalysisApp: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'query' | 'aoi' | 'data' | 'workflow' | 'admin'>('query');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [coordinates, setCoordinates] = useState<Coordinates>({ lat: 28.6139, lng: 77.2090 });
  const [selectedAnalysis, setSelectedAnalysis] = useState<string>('');
  const [expandedReasoning, setExpandedReasoning] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState('Delhi');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
    'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal'
  ];

  const analysisTypes = [
    { id: 'hospital', label: 'Hospital Site Suitability', icon: '🏥' },
    { id: 'flood', label: 'Flood Risk Assessment', icon: '🌊' },
    { id: 'school', label: 'School Location Analysis', icon: '🏫' },
    { id: 'commercial', label: 'Commercial Site Selection', icon: '🏢' }
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(inputValue),
        timestamp: new Date(),
        reasoning: generateReasoningSteps(),
        results: generateAnalysisResults()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const generateAIResponse = (query: string): string => {
    return `Based on your query "${query}", I've analyzed the location at coordinates (${coordinates.lat.toFixed(4)}, ${coordinates.lng.toFixed(4)}) in ${selectedState}. The analysis includes evaluation of multiple geospatial factors including land use, proximity to infrastructure, environmental constraints, and regulatory compliance.`;
  };

  const generateReasoningSteps = (): ReasoningStep[] => {
    return [
      {
        id: '1',
        step: 1,
        title: 'Query Understanding & Parameter Extraction',
        description: 'Parsed user query and extracted location coordinates, analysis type, and required datasets.',
        status: 'complete'
      },
      {
        id: '2',
        step: 2,
        title: 'Data Source Identification',
        description: 'Identified relevant Bhoonidhi datasets including Resourcesat-2A imagery, land use data, and infrastructure layers.',
        status: 'complete'
      },
      {
        id: '3',
        step: 3,
        title: 'Spatial Analysis Execution',
        description: 'Performed buffer analysis, proximity calculations, and overlay operations on multiple data layers.',
        status: 'complete'
      },
      {
        id: '4',
        step: 4,
        title: 'Constraint Evaluation',
        description: 'Evaluated regulatory constraints, environmental factors, and accessibility criteria.',
        status: 'complete'
      },
      {
        id: '5',
        step: 5,
        title: 'Result Synthesis & Recommendation',
        description: 'Compiled analysis results and generated suitability recommendation with supporting evidence.',
        status: 'complete'
      }
    ];
  };

  const generateAnalysisResults = (): AnalysisResult => {
    return {
      suitability: 'suitable',
      score: 78,
      factors: [
        {
          name: 'Land Use Compatibility',
          status: 'pass',
          value: 'Residential/Mixed Use',
          description: 'Current land use allows for the proposed development'
        },
        {
          name: 'Distance to Roads',
          status: 'pass',
          value: '250m',
          description: 'Within acceptable range for accessibility'
        },
        {
          name: 'Flood Risk Zone',
          status: 'warning',
          value: 'Low to Moderate',
          description: 'Some flood mitigation measures recommended'
        },
        {
          name: 'Population Density',
          status: 'pass',
          value: '5,200 per km²',
          description: 'Adequate population to support facility'
        }
      ],
      datasets: [
        {
          name: 'Resourcesat-2A LISS-IV',
          source: 'NRSC Bhoonidhi',
          resolution: '5.8m',
          date: '2024-10-15',
          url: '#'
        },
        {
          name: 'OpenStreetMap India',
          source: 'OSM',
          resolution: 'Vector',
          date: '2024-10-20',
          url: '#'
        },
        {
          name: 'Census India 2021',
          source: 'Census India',
          resolution: 'District Level',
          date: '2021',
          url: '#'
        }
      ],
      workflow: `{
  "analysis_type": "site_suitability",
  "location": {
    "latitude": ${coordinates.lat},
    "longitude": ${coordinates.lng},
    "state": "${selectedState}"
  },
  "steps": [
    {
      "step": 1,
      "operation": "buffer_analysis",
      "parameters": { "radius": 500 }
    },
    {
      "step": 2,
      "operation": "proximity_analysis",
      "layers": ["roads", "water_bodies"]
    },
    {
      "step": 3,
      "operation": "overlay_analysis",
      "layers": ["land_use", "flood_zones"]
    }
  ],
  "output": {
    "suitability_score": 78,
    "recommendation": "suitable"
  }
}`
    };
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getSuitabilityIcon = (status: string) => {
    switch (status) {
      case 'suitable':
        return <CheckCircle2 className="w-6 h-6 text-green-500" />;
      case 'not-suitable':
        return <XCircle className="w-6 h-6 text-red-500" />;
      case 'conditional':
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getFactorIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'fail':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`min-h-screen ${darkMode ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      {/* Header */}
      <header
        className={`${
          darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        } border-b sticky top-0 z-50`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2 rounded-lg ${
                darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
              }`}
            >
              {sidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1
                  className={`text-xl font-bold ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Bhoonidhi GeoAI
                </h1>
                <p
                  className={`text-xs ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Powered by ISRO
                </p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#"
              className={`text-sm font-medium ${
                darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Home
            </a>
            <a
              href="#"
              className={`text-sm font-medium ${
                darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              About
            </a>
            <a
              href="#"
              className={`text-sm font-medium ${
                darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Demo
            </a>
            <a
              href="#"
              className={`text-sm font-medium ${
                darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Documentation
            </a>
          </nav>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg ${
              darkMode
                ? "bg-gray-700 text-yellow-400"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {darkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside
            className={`w-80 ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            } border-r flex flex-col`}
          >
            {/* Quick Analysis Selection */}
            <div className="p-4 border-b border-gray-700">
              <h3
                className={`text-sm font-semibold mb-3 ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Quick Analysis
              </h3>
              <div className="space-y-2">
                {analysisTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      setSelectedAnalysis(type.id);
                      setInputValue(
                        `Analyze ${type.label.toLowerCase()} at coordinates ${
                          coordinates.lat
                        }, ${coordinates.lng}`
                      );
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center space-x-2 transition-colors ${
                      selectedAnalysis === type.id
                        ? "bg-orange-500 text-white"
                        : darkMode
                        ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <span>{type.icon}</span>
                    <span>{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Location Input */}
            <div className="p-4 border-b border-gray-700">
              <h3
                className={`text-sm font-semibold mb-3 ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Location
              </h3>
              <div className="space-y-3">
                <div>
                  <label
                    className={`text-xs ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    } mb-1 block`}
                  >
                    State
                  </label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className={`w-full px-3 py-2 rounded-lg text-sm ${
                      darkMode
                        ? "bg-gray-700 border-gray-600 text-white"
                        : "bg-white border-gray-300 text-gray-900"
                    } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                  >
                    {indianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label
                      className={`text-xs ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      } mb-1 block`}
                    >
                      Latitude
                    </label>
                    <input
                      type="number"
                      value={coordinates.lat}
                      onChange={(e) =>
                        setCoordinates({
                          ...coordinates,
                          lat: parseFloat(e.target.value),
                        })
                      }
                      step="0.0001"
                      className={`w-full px-3 py-2 rounded-lg text-sm ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-white"
                          : "bg-white border-gray-300 text-gray-900"
                      } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                    />
                  </div>
                  <div>
                    <label
                      className={`text-xs ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      } mb-1 block`}
                    >
                      Longitude
                    </label>
                    <input
                      type="number"
                      value={coordinates.lng}
                      onChange={(e) =>
                        setCoordinates({
                          ...coordinates,
                          lng: parseFloat(e.target.value),
                        })
                      }
                      step="0.0001"
                      className={`w-full px-3 py-2 rounded-lg text-sm ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-white"
                          : "bg-white border-gray-300 text-gray-900"
                      } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                    />
                  </div>
                </div>
                <button
                  className={`w-full py-2 rounded-lg text-sm font-medium flex items-center justify-center space-x-2 ${
                    darkMode
                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Pick from Map</span>
                </button>
              </div>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-4">
              <h3
                className={`text-sm font-semibold mb-3 ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Recent Analyses
              </h3>
              <div className="space-y-2">
                {messages
                  .filter((m) => m.role === "user")
                  .slice(-5)
                  .map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-2 rounded-lg text-xs cursor-pointer ${
                        darkMode
                          ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {msg.content.substring(0, 50)}...
                    </div>
                  ))}
              </div>
            </div>

            <div className="p-4 border-t border-gray-700">
              <button
                onClick={() => setMessages([])}
                className="w-full py-2 px-4 rounded-lg text-sm font-medium bg-orange-500 text-white hover:bg-orange-600 transition-colors"
              >
                Clear Conversation
              </button>
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div
            className={`${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            } border-b`}
          >
            <div className="flex space-x-1 px-4">
              {[
                { id: "query" as const, label: "Query & Chat", icon: Send },
                { id: "aoi" as const, label: "Map & AOI", icon: Globe },
                { id: "data" as const, label: "Data Sources", icon: Database },
                { id: "workflow" as const, label: "Workflow", icon: FileJson },
                { id: "admin" as const, label: "Settings", icon: Settings },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-orange-500 text-orange-500"
                      : darkMode
                      ? "border-transparent text-gray-400 hover:text-gray-300"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === "query" && (
              <div className="max-w-4xl mx-auto space-y-6">
                {/* Chat Messages */}
                {messages.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Globe className="w-8 h-8 text-white" />
                    </div>
                    <h2
                      className={`text-2xl font-bold mb-2 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Welcome to Bhoonidhi GeoAI
                    </h2>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      } mb-6`}
                    >
                      Ask me about spatial analysis, site suitability, or
                      geospatial queries
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                      {analysisTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => {
                            setSelectedAnalysis(type.id);
                            setInputValue(
                              `Analyze ${type.label.toLowerCase()} at coordinates ${
                                coordinates.lat
                              }, ${coordinates.lng}`
                            );
                          }}
                          className={`p-4 rounded-lg text-left ${
                            darkMode
                              ? "bg-gray-800 hover:bg-gray-700"
                              : "bg-white hover:bg-gray-50"
                          } border ${
                            darkMode ? "border-gray-700" : "border-gray-200"
                          }`}
                        >
                          <div className="text-2xl mb-2">{type.icon}</div>
                          <div
                            className={`font-medium ${
                              darkMode ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {type.label}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {messages.map((message) => (
                      <div key={message.id}>
                        {/* Message Bubble */}
                        <div
                          className={`flex ${
                            message.role === "user"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-3xl rounded-lg p-4 ${
                              message.role === "user"
                                ? "bg-orange-500 text-white"
                                : darkMode
                                ? "bg-gray-800 text-gray-100"
                                : "bg-white text-gray-900 border border-gray-200"
                            }`}
                          >
                            <div className="flex items-start space-x-3">
                              {message.role === "assistant" && (
                                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                                  <Globe className="w-4 h-4 text-white" />
                                </div>
                              )}
                              <div className="flex-1">
                                <p className="text-sm leading-relaxed">
                                  {message.content}
                                </p>
                                <p
                                  className={`text-xs mt-2 ${
                                    message.role === "user"
                                      ? "text-orange-100"
                                      : darkMode
                                      ? "text-gray-500"
                                      : "text-gray-400"
                                  }`}
                                >
                                  {message.timestamp.toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Reasoning Steps */}
                        {message.reasoning && (
                          <div className="mt-4 space-y-2">
                            <button
                              onClick={() =>
                                setExpandedReasoning(
                                  expandedReasoning === message.id
                                    ? null
                                    : message.id
                                )
                              }
                              className={`flex items-center space-x-2 text-sm font-medium ${
                                darkMode
                                  ? "text-gray-300 hover:text-white"
                                  : "text-gray-700 hover:text-gray-900"
                              }`}
                            >
                              {expandedReasoning === message.id ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                              <span>
                                Chain-of-Thought Reasoning (
                                {message.reasoning.length} steps)
                              </span>
                            </button>

                            {expandedReasoning === message.id && (
                              <div className="space-y-3 pl-4">
                                {message.reasoning.map((step) => (
                                  <div
                                    key={step.id}
                                    className={`p-4 rounded-lg border ${
                                      darkMode
                                        ? "bg-gray-800 border-gray-700"
                                        : "bg-white border-gray-200"
                                    }`}
                                  >
                                    <div className="flex items-start space-x-3">
                                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-bold">
                                        {step.step}
                                      </div>
                                      <div className="flex-1">
                                        <h4
                                          className={`font-medium text-sm mb-1 ${
                                            darkMode
                                              ? "text-white"
                                              : "text-gray-900"
                                          }`}
                                        >
                                          {step.title}
                                        </h4>
                                        <p
                                          className={`text-sm ${
                                            darkMode
                                              ? "text-gray-400"
                                              : "text-gray-600"
                                          }`}
                                        >
                                          {step.description}
                                        </p>
                                      </div>
                                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Analysis Results */}
                        {message.results && (
                          <div className="mt-4 space-y-4">
                            {/* Suitability Summary */}
                            <div
                              className={`p-6 rounded-lg border ${
                                darkMode
                                  ? "bg-gray-800 border-gray-700"
                                  : "bg-white border-gray-200"
                              }`}
                            >
                              <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                  {getSuitabilityIcon(
                                    message.results.suitability
                                  )}
                                  <div>
                                    <h3
                                      className={`font-semibold ${
                                        darkMode
                                          ? "text-white"
                                          : "text-gray-900"
                                      }`}
                                    >
                                      Analysis Result
                                    </h3>
                                    <p
                                      className={`text-sm capitalize ${
                                        darkMode
                                          ? "text-gray-400"
                                          : "text-gray-600"
                                      }`}
                                    >
                                      {message.results.suitability.replace(
                                        "-",
                                        " "
                                      )}
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-3xl font-bold text-orange-500">
                                    {message.results.score}
                                  </div>
                                  <div
                                    className={`text-xs ${
                                      darkMode
                                        ? "text-gray-400"
                                        : "text-gray-600"
                                    }`}
                                  >
                                    Suitability Score
                                  </div>
                                </div>
                              </div>

                              {/* Factors */}
                              <div className="space-y-3">
                                {message.results.factors.map((factor, idx) => (
                                  <div
                                    key={idx}
                                    className={`p-3 rounded-lg ${
                                      darkMode ? "bg-gray-700" : "bg-gray-50"
                                    }`}
                                  >
                                    <div className="flex items-start space-x-3">
                                      {getFactorIcon(factor.status)}
                                      <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                          <span
                                            className={`font-medium text-sm ${
                                              darkMode
                                                ? "text-white"
                                                : "text-gray-900"
                                            }`}
                                          >
                                            {factor.name}
                                          </span>
                                          <span
                                            className={`text-sm font-medium ${
                                              darkMode
                                                ? "text-gray-300"
                                                : "text-gray-700"
                                            }`}
                                          >
                                            {factor.value}
                                          </span>
                                        </div>
                                        <p
                                          className={`text-xs ${
                                            darkMode
                                              ? "text-gray-400"
                                              : "text-gray-600"
                                          }`}
                                        >
                                          {factor.description}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Download Options */}
                              <div className="flex items-center space-x-2 mt-4">
                                <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors">
                                  <Download className="w-4 h-4" />
                                  <span>Download Report</span>
                                </button>
                                <button
                                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium ${
                                    darkMode
                                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                  }`}
                                >
                                  <Globe className="w-4 h-4" />
                                  <span>Export Map</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div
                      className={`rounded-lg p-4 ${
                        darkMode
                          ? "bg-gray-800"
                          : "bg-white border border-gray-200"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                          <Loader2 className="w-4 h-4 text-white animate-spin" />
                        </div>
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0.4s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>
            )}

            {activeTab === "aoi" && (
              <div className="h-full">
                <div
                  className={`h-full rounded-lg border ${
                    darkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-gray-100 border-gray-200"
                  } flex items-center justify-center`}
                >
                  <div className="text-center">
                    <Globe
                      className={`w-16 h-16 mx-auto mb-4 ${
                        darkMode ? "text-gray-600" : "text-gray-400"
                      }`}
                    />
                    <h3
                      className={`text-lg font-semibold mb-2 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Interactive Map View
                    </h3>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      } mb-4`}
                    >
                      Leaflet map integration placeholder
                    </p>
                    <p
                      className={`text-sm ${
                        darkMode ? "text-gray-500" : "text-gray-500"
                      }`}
                    >
                      Current location: {coordinates.lat.toFixed(4)}°N,{" "}
                      {coordinates.lng.toFixed(4)}°E
                    </p>
                    <div className="mt-4 flex items-center justify-center space-x-2">
                      <button
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${
                          darkMode
                            ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                            : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                        }`}
                      >
                        Draw Polygon
                      </button>
                      <button
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${
                          darkMode
                            ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                            : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                        }`}
                      >
                        Place Marker
                      </button>
                      <button className="px-4 py-2 rounded-lg text-sm font-medium bg-orange-500 text-white hover:bg-orange-600">
                        Toggle Layers
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "data" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div>
                  <h2
                    className={`text-2xl font-bold mb-2 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Available Data Sources
                  </h2>
                  <p
                    className={`${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Satellite imagery and geospatial datasets from Bhoonidhi
                  </p>
                </div>

                {messages.length > 0 &&
                messages[messages.length - 1].results ? (
                  <div className="space-y-4">
                    {messages[messages.length - 1].results!.datasets.map(
                      (dataset, idx) => (
                        <div
                          key={idx}
                          className={`p-6 rounded-lg border ${
                            darkMode
                              ? "bg-gray-800 border-gray-700"
                              : "bg-white border-gray-200"
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <Database className="w-5 h-5 text-orange-500" />
                                <h3
                                  className={`font-semibold ${
                                    darkMode ? "text-white" : "text-gray-900"
                                  }`}
                                >
                                  {dataset.name}
                                </h3>
                              </div>
                              <div
                                className={`grid grid-cols-3 gap-4 text-sm ${
                                  darkMode ? "text-gray-400" : "text-gray-600"
                                }`}
                              >
                                <div>
                                  <span className="font-medium">Source:</span>
                                  <p>{dataset.source}</p>
                                </div>
                                <div>
                                  <span className="font-medium">
                                    Resolution:
                                  </span>
                                  <p>{dataset.resolution}</p>
                                </div>
                                <div>
                                  <span className="font-medium">Date:</span>
                                  <p>{dataset.date}</p>
                                </div>
                              </div>
                            </div>
                            {dataset.url && (
                              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors">
                                <Download className="w-4 h-4" />
                                <span>Download</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <div
                    className={`p-12 rounded-lg border text-center ${
                      darkMode
                        ? "bg-gray-800 border-gray-700"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <Database
                      className={`w-16 h-16 mx-auto mb-4 ${
                        darkMode ? "text-gray-600" : "text-gray-400"
                      }`}
                    />
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      Run an analysis to see available data sources
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "workflow" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div>
                  <h2
                    className={`text-2xl font-bold mb-2 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Analysis Workflow
                  </h2>
                  <p
                    className={`${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    JSON representation of the analysis process
                  </p>
                </div>

                {messages.length > 0 &&
                messages[messages.length - 1].results ? (
                  <div
                    className={`rounded-lg border overflow-hidden ${
                      darkMode
                        ? "bg-gray-800 border-gray-700"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between p-4 border-b ${
                        darkMode
                          ? "border-gray-700 bg-gray-900"
                          : "border-gray-200 bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <FileJson className="w-5 h-5 text-orange-500" />
                        <span
                          className={`font-medium ${
                            darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          workflow.json
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          copyToClipboard(
                            messages[messages.length - 1].results!.workflow
                          )
                        }
                        className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm ${
                          darkMode
                            ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                            : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                        }`}
                      >
                        <Copy className="w-4 h-4" />
                        <span>Copy</span>
                      </button>
                    </div>
                    <pre
                      className={`p-6 overflow-x-auto text-sm ${
                        darkMode ? "text-gray-300" : "text-gray-800"
                      }`}
                    >
                      <code>
                        {messages[messages.length - 1].results!.workflow}
                      </code>
                    </pre>
                  </div>
                ) : (
                  <div
                    className={`p-12 rounded-lg border text-center ${
                      darkMode
                        ? "bg-gray-800 border-gray-700"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <FileJson
                      className={`w-16 h-16 mx-auto mb-4 ${
                        darkMode ? "text-gray-600" : "text-gray-400"
                      }`}
                    />
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      Run an analysis to see the workflow
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "admin" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div>
                  <h2
                    className={`text-2xl font-bold mb-2 ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Settings & Configuration
                  </h2>
                  <p
                    className={`${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Manage API keys and application preferences
                  </p>
                </div>

                <div className="space-y-4">
                  <div
                    className={`p-6 rounded-lg border ${
                      darkMode
                        ? "bg-gray-800 border-gray-700"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <h3
                      className={`font-semibold mb-4 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      API Configuration
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label
                          className={`block text-sm font-medium mb-2 ${
                            darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          Bhoonidhi API Key
                        </label>
                        <input
                          type="password"
                          placeholder="Enter your Bhoonidhi API key"
                          className={`w-full px-4 py-2 rounded-lg ${
                            darkMode
                              ? "bg-gray-700 border-gray-600 text-white"
                              : "bg-white border-gray-300 text-gray-900"
                          } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                        />
                      </div>
                      <div>
                        <label
                          className={`block text-sm font-medium mb-2 ${
                            darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          OpenAI API Key
                        </label>
                        <input
                          type="password"
                          placeholder="Enter your OpenAI API key"
                          className={`w-full px-4 py-2 rounded-lg ${
                            darkMode
                              ? "bg-gray-700 border-gray-600 text-white"
                              : "bg-white border-gray-300 text-gray-900"
                          } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                        />
                      </div>
                      <button className="px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors">
                        Save Configuration
                      </button>
                    </div>
                  </div>

                  <div
                    className={`p-6 rounded-lg border ${
                      darkMode
                        ? "bg-gray-800 border-gray-700"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <h3
                      className={`font-semibold mb-4 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Display Preferences
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm ${
                            darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          Dark Mode
                        </span>
                        <button
                          onClick={() => setDarkMode(!darkMode)}
                          className={`relative w-12 h-6 rounded-full transition-colors ${
                            darkMode ? "bg-orange-500" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                              darkMode ? "transform translate-x-6" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm ${
                            darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          Show Reasoning Steps
                        </span>
                        <button className="relative w-12 h-6 rounded-full bg-orange-500">
                          <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transform translate-x-6" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm ${
                            darkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          Auto-export Results
                        </span>
                        <button className="relative w-12 h-6 rounded-full bg-gray-300">
                          <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-6 rounded-lg border ${
                      darkMode
                        ? "bg-gray-800 border-gray-700"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <h3
                      className={`font-semibold mb-4 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      About Bhoonidhi GeoAI
                    </h3>
                    <div
                      className={`text-sm space-y-2 ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      <p>Version: 1.0.0</p>
                      <p>Powered by ISRO's Bhoonidhi platform</p>
                      <p>Built with React, TypeScript, and Tailwind CSS</p>
                      <a
                        href="#"
                        className="flex items-center space-x-1 text-orange-500 hover:text-orange-600"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>View Documentation</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input - Fixed at bottom for Query tab */}
          {activeTab === "query" && (
            <div
              className={`${
                darkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              } border-t p-4`}
            >
              <div className="max-w-4xl mx-auto">
                <div className="flex items-end space-x-3">
                  <div className="flex-1">
                    <textarea
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder="Ask me about spatial analysis (e.g., 'Can I build a hospital here?')"
                      rows={3}
                      className={`w-full px-4 py-3 rounded-lg resize-none ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                          : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                      } border focus:outline-none focus:ring-2 focus:ring-orange-500`}
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className="px-6 py-3 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send</span>
                  </button>
                </div>
                <p
                  className={`text-xs mt-2 ${
                    darkMode ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  Press Enter to send, Shift+Enter for new line
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer
        className={`${
          darkMode
            ? "bg-gray-800 border-gray-700 text-gray-400"
            : "bg-white border-gray-200 text-gray-600"
        } border-t px-6 py-4`}
      >
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-6">
            <span>© 2024 Bhoonidhi GeoAI</span>
            <a href="#" className="hover:text-orange-500">
              Privacy
            </a>
            <a href="#" className="hover:text-orange-500">
              Terms
            </a>
            <a href="#" className="hover:text-orange-500">
              Contact
            </a>
          </div>
          <div className="flex items-center space-x-2">
            <span>Powered by</span>
            <span className="font-semibold text-orange-500">
              ISRO Bhoonidhi
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GeospatialAnalysisApp;