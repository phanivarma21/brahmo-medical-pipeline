import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { Upload, Mic, Loader2 } from 'lucide-react';

const UploadZone = ({ onProcessingStart, onProcessingComplete, loading }) => {
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('audio', file);

    onProcessingStart();
    
    try {
      const response = await axios.post('http://localhost:5000/api/process-voice-note', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      onProcessingComplete(response.data);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Processing failed: ' + (error.response?.data?.error || error.message));
      onProcessingStart(false);
    }
  }, [onProcessingStart, onProcessingComplete]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/mpeg': ['.mp3'],
      'audio/wav': ['.wav'],
      'audio/m4a': ['.m4a'],
      'audio/ogg': ['.ogg']
    },
    maxFiles: 1,
    disabled: loading
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
            <Mic className="h-10 w-10 text-blue-600" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Upload Doctor's Voice Note</h2>
          <p className="text-gray-600 mb-6">Upload clinical voice recordings for AI processing</p>
        </div>

        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors
            ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'}
            ${loading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input {...getInputProps()} />
          <Upload className={`mx-auto h-12 w-12 ${isDragActive ? 'text-blue-500' : 'text-gray-400'}`} />
          <p className="mt-2 text-sm text-gray-600">
            {isDragActive
              ? 'Drop the audio file here'
              : 'Drag & drop an audio file here, or click to select'}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Supports: MP3, WAV, M4A, OGG (Max 25MB)
          </p>
        </div>

        {loading && (
          <div className="mt-6 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-2" />
            <p className="text-gray-600">Processing voice note...</p>
            <p className="text-xs text-gray-500">Running AI pipeline (transcription → NER → context assembly → LLM)</p>
          </div>
        )}

        <div className="mt-8 bg-gray-50 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">Pipeline Features:</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Whisper Transcription</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Medical NER</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Context Assembly (Patent #74841377)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span>LLM Clinical Analysis</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> For demo without OpenAI API key, simulated processing will be used.
          Get your free API key from <a href="https://platform.openai.com" className="underline" target="_blank">OpenAI</a> for full functionality.
        </p>
      </div>
    </div>
  );
};

export default UploadZone;