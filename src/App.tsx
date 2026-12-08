import { useEffect, useState } from 'react';
import { AboutModal } from './components/AboutModal';
import { CareerGpsTab } from './components/CareerGpsTab';
import { ExamFlashcardsTab } from './components/ExamFlashcardsTab';
import { HeaderBar } from './components/HeaderBar';
import { MindMapTab } from './components/MindMapTab';
import { SnapExplainTab } from './components/SnapExplainTab';
import { NCERT_SAMPLES } from './data/ncertSamples';
import type {
  ClassLevel,
  EngineMode,
  LanguageMode,
  StudyPack,
  TabId,
} from './types/study';
import { analyzeOfflineStudyInput } from './utils/offlineEngine';

interface UploadedPhotoData {
  previewUrl: string;
  base64: string;
  mimeType: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('explain');
  const [classLevel, setClassLevel] = useState<ClassLevel>('Class 10');
  const [languageMode, setLanguageMode] = useState<LanguageMode>('hinglish');
  const [engineMode, setEngineMode] = useState<EngineMode>('offline');
  const [serverAiConfigured, setServerAiConfigured] = useState(false);

  const [studyPack, setStudyPack] = useState<StudyPack>(NCERT_SAMPLES.photosynthesis);
  const [uploadedPhoto, setUploadedPhoto] = useState<UploadedPhotoData | null>(null);
  const [inputText, setInputText] = useState<string>(
    NCERT_SAMPLES.photosynthesis.sampleSourceText ?? ''
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Check server-side Gemini Vision availability cleanly on mount
  useEffect(() => {
    let cancelled = false;
    fetch('/api/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.aiConfigured === 'boolean') {
          setServerAiConfigured(data.aiConfigured);
          if (data.aiConfigured) {
            setEngineMode('live');
          }
        }
      })
      .catch(() => {
        if (!cancelled) {
          setServerAiConfigured(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleImageSelect = (file: File | null) => {
    setErrorMessage(null);
    if (!file) {
      setUploadedPhoto(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = dataUrl.indexOf(',');
      const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : '';
      setUploadedPhoto({
        previewUrl: dataUrl,
        base64,
        mimeType: file.type || 'image/jpeg',
      });
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSample = (sampleId: string) => {
    setErrorMessage(null);
    setUploadedPhoto(null);
    const pack = analyzeOfflineStudyInput('', classLevel, sampleId);
    setStudyPack(pack);
    setClassLevel(pack.classLevel);
    setInputText(pack.sampleSourceText ?? '');
  };

  const runStudyAnalysis = async (
    textToAnalyze: string,
    photo: UploadedPhotoData | null,
    forceOffline = false
  ) => {
    const cleanText = textToAnalyze.trim();
    if (!cleanText && !photo) {
      setErrorMessage(
        'Please upload a textbook photo, paste an NCERT paragraph, or choose one of the 1-click NCERT samples below.'
      );
      return;
    }

    setErrorMessage(null);

    if (forceOffline || engineMode === 'offline') {
      const offlinePack = analyzeOfflineStudyInput(
        cleanText,
        classLevel,
        undefined,
        Boolean(photo)
      );
      setStudyPack(offlinePack);
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          imageBase64: photo?.base64,
          imageMimeType: photo?.mimeType,
          classLevel,
          languageMode,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setErrorMessage(
          payload?.error ||
            'Gemini Vision Live could not complete this request. You can analyze immediately using Smart Offline Engine.'
        );
        return;
      }

      setStudyPack(payload as StudyPack);
    } catch {
      setErrorMessage(
        'Network connection unavailable for Gemini Vision Live. Click below to analyze instantly with the Smart Offline Engine.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnalyzeFromSnap = (forceOffline = false) => {
    void runStudyAnalysis(inputText, uploadedPhoto, forceOffline);
  };

  const handleGenerateTopicFromMindMap = (topic: string) => {
    setInputText(topic);
    void runStudyAnalysis(topic, null, engineMode === 'offline');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <HeaderBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        classLevel={classLevel}
        onClassLevelChange={setClassLevel}
        languageMode={languageMode}
        onLanguageModeChange={setLanguageMode}
        engineMode={engineMode}
        onEngineModeChange={(mode) => {
          setEngineMode(mode);
          setErrorMessage(null);
        }}
        serverAiConfigured={serverAiConfigured}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-10 lg:px-8">
        {activeTab === 'explain' && (
          <SnapExplainTab
            studyPack={studyPack}
            languageMode={languageMode}
            engineMode={engineMode}
            serverAiConfigured={serverAiConfigured}
            uploadedImagePreview={uploadedPhoto?.previewUrl ?? null}
            inputText={inputText}
            isAnalyzing={isAnalyzing}
            errorMessage={errorMessage}
            onImageSelect={handleImageSelect}
            onInputTextChange={setInputText}
            onLoadSample={handleLoadSample}
            onAnalyze={handleAnalyzeFromSnap}
            onSendToMindMap={() => setActiveTab('mindmap')}
          />
        )}

        {activeTab === 'mindmap' && (
          <MindMapTab
            studyPack={studyPack}
            languageMode={languageMode}
            isGenerating={isAnalyzing}
            onGenerateTopic={handleGenerateTopicFromMindMap}
            onGoToExam={() => setActiveTab('exam')}
          />
        )}

        {activeTab === 'exam' && (
          <ExamFlashcardsTab studyPack={studyPack} languageMode={languageMode} />
        )}

        {activeTab === 'career' && (
          <CareerGpsTab classLevel={classLevel} languageMode={languageMode} />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white pb-16 md:pb-0">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-medium text-slate-600">
            GyanDrishti AI • Built Solo by Prince Vishwakarma for Next-Gen Innovators Challenge 2.0 (NIC 2.0)
          </p>
          <p className="text-slate-400">
            Class 9–12 NCERT Vernacular Study Lab
          </p>
        </div>
      </footer>

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
}
