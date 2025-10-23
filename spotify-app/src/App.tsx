import { useState, useEffect, useRef } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Shuffle, Repeat } from 'lucide-react'
import './App.css'

interface Song {
  id: number
  title: string
  artist: string
  album: string
  duration: number
  coverUrl: string
}

const songs: Song[] = [
  {
    id: 1,
    title: "Midnight Dreams",
    artist: "Luna Eclipse",
    album: "Nocturnal Vibes",
    duration: 234,
    coverUrl: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&h=400&fit=crop"
  },
  {
    id: 2,
    title: "Electric Pulse",
    artist: "Neon Waves",
    album: "Synthwave Collection",
    duration: 198,
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop"
  },
  {
    id: 3,
    title: "Ocean Breeze",
    artist: "Coastal Harmony",
    album: "Seaside Sessions",
    duration: 267,
    coverUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop"
  },
  {
    id: 4,
    title: "Urban Jungle",
    artist: "City Lights",
    album: "Metropolitan Sounds",
    duration: 212,
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop"
  },
  {
    id: 5,
    title: "Starlight Serenade",
    artist: "Cosmic Dreams",
    album: "Galaxy Grooves",
    duration: 289,
    coverUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop"
  }
]

function App() {
  const [currentSong, setCurrentSong] = useState<Song>(songs[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(70)
  const [isLiked, setIsLiked] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState(0)
  const progressInterval = useRef<number | null>(null)

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = window.setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= currentSong.duration) {
            handleNext()
            return 0
          }
          return prev + 1
        })
      }, 1000)
    } else {
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
      }
    }

    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
      }
    }
  }, [isPlaying, currentSong])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleNext = () => {
    const currentIndex = songs.findIndex(s => s.id === currentSong.id)
    const nextIndex = (currentIndex + 1) % songs.length
    setCurrentSong(songs[nextIndex])
    setCurrentTime(0)
  }

  const handlePrevious = () => {
    if (currentTime > 3) {
      setCurrentTime(0)
    } else {
      const currentIndex = songs.findIndex(s => s.id === currentSong.id)
      const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1
      setCurrentSong(songs[prevIndex])
      setCurrentTime(0)
    }
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = x / rect.width
    setCurrentTime(Math.floor(percentage * currentSong.duration))
  }

  const handleSongSelect = (song: Song) => {
    setCurrentSong(song)
    setCurrentTime(0)
    setIsPlaying(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            Spotify Player
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-purple-800 to-indigo-900 rounded-3xl p-8 shadow-2xl backdrop-blur-lg bg-opacity-50">
              <div className="flex flex-col items-center">
                <div className="relative mb-8 group">
                  <div className={`absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur-xl opacity-75 ${isPlaying ? 'animate-pulse' : ''}`}></div>
                  <img 
                    src={currentSong.coverUrl}
                    alt={currentSong.title}
                    className={`relative w-80 h-80 rounded-2xl shadow-2xl object-cover transition-transform duration-500 ${isPlaying ? 'scale-105 animate-spin-slow' : 'scale-100'}`}
                    style={{ animationDuration: '20s' }}
                  />
                </div>

                <div className="text-center mb-6 w-full">
                  <h2 className="text-3xl font-bold mb-2">{currentSong.title}</h2>
                  <p className="text-xl text-gray-300">{currentSong.artist}</p>
                  <p className="text-sm text-gray-400">{currentSong.album}</p>
                </div>

                <div className="w-full mb-6">
                  <div 
                    className="h-2 bg-gray-700 rounded-full cursor-pointer relative overflow-hidden group"
                    onClick={handleProgressClick}
                  >
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transition-all duration-300 relative"
                      style={{ width: `${(currentTime / currentSong.duration) * 100}%` }}
                    >
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(currentSong.duration)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-6 mb-6">
                  <button 
                    onClick={() => setIsShuffle(!isShuffle)}
                    className={`p-2 rounded-full transition-all ${isShuffle ? 'text-green-400' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Shuffle size={20} />
                  </button>
                  <button 
                    onClick={handlePrevious}
                    className="p-3 hover:bg-white hover:bg-opacity-10 rounded-full transition-all"
                  >
                    <SkipBack size={28} />
                  </button>
                  <button 
                    onClick={handlePlayPause}
                    className="p-5 bg-white text-black rounded-full hover:scale-110 transition-transform shadow-lg"
                  >
                    {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                  </button>
                  <button 
                    onClick={handleNext}
                    className="p-3 hover:bg-white hover:bg-opacity-10 rounded-full transition-all"
                  >
                    <SkipForward size={28} />
                  </button>
                  <button 
                    onClick={() => setRepeatMode((repeatMode + 1) % 3)}
                    className={`p-2 rounded-full transition-all ${repeatMode > 0 ? 'text-green-400' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Repeat size={20} />
                  </button>
                </div>

                <div className="flex items-center gap-4 w-full max-w-xs">
                  <Volume2 size={20} className="text-gray-400" />
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="flex-1 h-1 bg-gray-700 rounded-full appearance-none cursor-pointer slider"
                  />
                  <span className="text-sm text-gray-400 w-8">{volume}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 shadow-2xl backdrop-blur-lg bg-opacity-50">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Queue</h3>
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-2 rounded-full transition-all ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-white'}`}
                >
                  <Heart size={24} fill={isLiked ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="space-y-3">
                {songs.map((song) => (
                  <div 
                    key={song.id}
                    onClick={() => handleSongSelect(song)}
                    className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all hover:bg-white hover:bg-opacity-10 ${
                      currentSong.id === song.id ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg' : ''
                    }`}
                  >
                    <img 
                      src={song.coverUrl}
                      alt={song.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{song.title}</p>
                      <p className="text-sm text-gray-400 truncate">{song.artist}</p>
                    </div>
                    <span className="text-sm text-gray-400">{formatTime(song.duration)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-br from-green-800 to-teal-900 rounded-3xl p-6 shadow-2xl backdrop-blur-lg bg-opacity-50">
              <h3 className="text-xl font-bold mb-4">Now Playing</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-300">Bitrate:</span>
                  <span className="font-semibold">320 kbps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Format:</span>
                  <span className="font-semibold">MP3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Sample Rate:</span>
                  <span className="font-semibold">44.1 kHz</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Daily Mix', 'Discover Weekly', 'Release Radar', 'Liked Songs'].map((playlist, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 hover:scale-105 transition-transform cursor-pointer shadow-lg"
            >
              <div className="w-full h-32 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl mb-3 flex items-center justify-center">
                <span className="text-4xl">🎵</span>
              </div>
              <p className="font-semibold">{playlist}</p>
              <p className="text-sm text-gray-400">Your personalized mix</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg) scale(1.05);
          }
          to {
            transform: rotate(360deg) scale(1.05);
          }
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
        }

        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  )
}

export default App
