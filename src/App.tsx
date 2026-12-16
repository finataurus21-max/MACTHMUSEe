
import { useState } from 'react'

const outfits = [
  {
    name: 'Y2K Streetwear',
    clothes: 'Baby tee + Baggy jeans + Sneakers',
    makeup: 'Glossy lips + Thin eyeliner',
    color: '#173D34',
    emoji: '★'
  },
  {
    name: 'Vintage Grunge',
    clothes: 'Oversized jacket + Dark jeans',
    makeup: 'Smokey eyes + Nude lips',
    color: '#652638',
    emoji: '✦'
  },
  {
    name: 'Denim Era',
    clothes: 'Denim jacket + Wide-leg jeans',
    makeup: 'Brown liner + Peach blush',
    color: '#172B4D',
    emoji: '♡'
  },
  {
    name: 'Off-Duty Model',
    clothes: 'Basic tank + Cargo pants',
    makeup: 'Clean base + Glossy lips',
    color: '#555344',
    emoji: '✧'
  }
]

const colors = {
  green: '#173D34',
  maroon: '#652638',
  navy: '#172B4D',
  cream: '#EDE4D2',
  white: '#F8F5EC',
  muted: '#A99F8B',
  dark: '#17251F'
}

export default function App() {
  const [page, setPage] = useState('Home')
  const [style, setStyle] = useState('Y2K Streetwear')
  const [saved, setSaved] = useState<string[]>([])
  const [wardrobe, setWardrobe] = useState<string[]>([
    'White baby tee',
    'Blue baggy jeans',
    'Black cargo pants'
  ])

  const recommendation =
    outfits.find(o => o.name === style) || outfits[0]

  function uploadClothes(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) setWardrobe([...wardrobe, file.name])
  }

  const buttonStyle = {
    background: colors.green,
    color: colors.cream,
    border: '1px solid #48675A',
    borderRadius: 5,
    padding: '13px 20px',
    cursor: 'pointer',
    fontWeight: 'bold' as const,
    letterSpacing: 1
  }

  const cardStyle = {
    background: '#F8F5EC',
    border: '1px solid #D4CCB9',
    padding: 18,
    margin: '12px 0',
    borderRadius: 8,
    color: colors.dark
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: colors.cream,
      color: colors.dark,
      fontFamily: 'Arial, sans-serif'
    }}>

      {/* HEADER */}
      <header style={{
        background: colors.green,
        color: colors.cream,
        padding: '30px 18px',
        textAlign: 'center',
        borderBottom: '5px solid ' + colors.maroon
      }}>
        <p style={{
          fontSize: 10,
          letterSpacing: 5,
          color: '#C4BBA8'
        }}>
          YOUR PERSONAL STYLE ARCHIVE
        </p>

        <h1 style={{
          fontSize: 38,
          letterSpacing: -2,
          margin: '8px 0',
          fontWeight: 900
        }}>
          MATCHMUSE<span style={{ color: '#C58C65' }}>®</span>
        </h1>

        <p style={{
          fontSize: 11,
          letterSpacing: 3
        }}>
          YOUR STYLE. YOUR BEAUTY. YOUR MUSE.
        </p>
      </header>

      {/* NAVIGATION */}
      <nav style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: 7,
        padding: 13,
        background: colors.white,
        borderBottom: '1px solid #D4CCB9'
      }}>
        {['Home', 'Wardrobe', 'GlamMatch', 'My Looks'].map(item => (
          <button
            key={item}
            onClick={() => setPage(item)}
            style={{
              padding: '10px 13px',
              border: 'none',
              borderRadius: 4,
              background: page === item ? colors.maroon : 'transparent',
              color: page === item ? colors.white : colors.dark,
              fontSize: 11,
              fontWeight: 'bold',
              letterSpacing: 1,
              cursor: 'pointer'
            }}
          >
            {item.toUpperCase()}
          </button>
        ))}
      </nav>

      <main style={{
        maxWidth: 650,
        margin: 'auto',
        padding: 20
      }}>

        {/* HOME */}
        {page === 'Home' && <>
          <div style={{
            background: colors.navy,
            color: colors.white,
            padding: '35px 22px',
            borderRadius: 8,
            position: 'relative',
            overflow: 'hidden'
          }}>
            <p style={{
              color: '#C9BBA0',
              letterSpacing: 4,
              fontSize: 10
            }}>
              EST. 2026 / STYLE DEPARTMENT
            </p>

            <h2 style={{
              fontSize: 38,
              lineHeight: 1.1,
              margin: '20px 0',
              fontWeight: 900
            }}>
              DRESS LIKE<br />
              YOU MEAN IT.
            </h2>

            <p style={{
              color: '#D8D5C9',
              lineHeight: 1.7,
              fontSize: 13
            }}>
              Discover your aesthetic. Build your wardrobe.
              Find your signature look.
            </p>

            <button
              onClick={() => setPage('GlamMatch')}
              style={{
                ...buttonStyle,
                background: colors.maroon,
                marginTop: 15
              }}
            >
              EXPLORE YOUR STYLE ↗
            </button>

            <div style={{
              textAlign: 'right',
              fontSize: 65,
              color: '#C4BBA8',
              marginTop: 5
            }}>
              ✳
            </div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 25,
            alignItems: 'center'
          }}>
            <h3>THE STYLE EDIT</h3>
            <span style={{ fontSize: 10, letterSpacing: 2 }}>
              VOL. 001
            </span>
          </div>

          {[
            ['01', 'WARDROBE', 'Build your fashion collection'],
            ['02', 'GLAMMATCH', 'Find your makeup aesthetic'],
            ['03', 'MY LOOKS', 'Keep your favourite outfits']
          ].map(item => (
            <div
              key={item[0]}
              onClick={() => setPage(
                item[1] === 'WARDROBE' ? 'Wardrobe' :
                item[1] === 'GLAMMATCH' ? 'GlamMatch' : 'My Looks'
              )}
              style={{
                ...cardStyle,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                cursor: 'pointer'
              }}
            >
              <span style={{
                color: colors.maroon,
                fontWeight: 'bold',
                fontSize: 22
              }}>
                {item[0]}
              </span>
              <div>
                <b style={{ letterSpacing: 2 }}>{item[1]}</b>
                <p style={{ fontSize: 12, marginBottom: 0 }}>
                  {item[2]}
                </p>
              </div>
              <span style={{ marginLeft: 'auto' }}>↗</span>
            </div>
          ))}
        </>}

        {/* WARDROBE */}
        {page === 'Wardrobe' && <>
          <p style={{ color: colors.maroon, letterSpacing: 3, fontSize: 10 }}>
            YOUR COLLECTION / 001
          </p>
          <h2>MY WARDROBE.</h2>
          <p style={{ fontSize: 13 }}>
            Your closet, your rules. Add pieces to your collection.
          </p>

          <label style={{
            ...buttonStyle,
            display: 'inline-block',
            margin: '15px 0'
          }}>
            + ADD CLOTHING
            <input
              type="file"
              accept="image/*"
              onChange={uploadClothes}
              style={{ display: 'none' }}
            />
          </label>

          <div style={{
            background: colors.green,
            color: colors.cream,
            padding: 15,
            borderRadius: 5
          }}>
            <b>MY COLLECTION</b>
            <span style={{ float: 'right' }}>
              {wardrobe.length} ITEMS
            </span>
          </div>

          {wardrobe.map((item, i) => (
            <div key={i} style={{
              ...cardStyle,
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <span>✦ {item}</span>
              <span style={{ color: colors.maroon }}>#{i + 1}</span>
            </div>
          ))}
        </>}

        {/* GLAMMATCH */}
        {page === 'GlamMatch' && <>
          <p style={{ color: colors.maroon, letterSpacing: 3, fontSize: 10 }}>
            FIND YOUR AESTHETIC / 002
          </p>
          <h2>GLAMMATCH ✳</h2>
          <p style={{ fontSize: 13 }}>
            Different moods. Different looks. Which one is YOU?
          </p>

          {outfits.map(o => (
            <button
              key={o.name}
              onClick={() => setStyle(o.name)}
              style={{
                width: '100%',
                padding: 17,
                margin: '7px 0',
                background: style === o.name ? o.color : colors.white,
                color: style === o.name ? colors.white : colors.dark,
                border: '1px solid #D4CCB9',
                borderRadius: 5,
                textAlign: 'left',
                cursor: 'pointer',
                fontWeight: 'bold',
                letterSpacing: 1
              }}
            >
              {o.emoji}　{o.name}
              <span style={{ float: 'right' }}>
                {style === o.name ? '✓' : '↗'}
              </span>
            </button>
          ))}

          <div style={{
            marginTop: 22,
            padding: 22,
            background: recommendation.color,
            color: colors.white,
            borderRadius: 7
          }}>
            <p style={{
              fontSize: 10,
              letterSpacing: 3,
              color: '#D4CCB9'
            }}>
              YOUR STYLE MATCH
            </p>

            <h2 style={{ fontSize: 27 }}>
              {recommendation.name}
            </h2>

            <hr style={{ borderColor: '#ffffff55' }} />

            <p>✦ OUTFIT</p>
            <p>{recommendation.clothes}</p>

            <p>✦ MAKEUP</p>
            <p>{recommendation.makeup}</p>

            <button
              onClick={() => setSaved([...saved, recommendation.name])}
              style={{
                ...buttonStyle,
                background: colors.cream,
                color: colors.dark,
                marginTop: 12
              }}
            >
              ♡ SAVE THIS LOOK
            </button>
          </div>
        </>}

        {/* MY LOOKS */}
        {page === 'My Looks' && <>
          <p style={{ color: colors.maroon, letterSpacing: 3, fontSize: 10 }}>
            YOUR PERSONAL ARCHIVE / 003
          </p>
          <h2>MY LOOKS ♡</h2>
          <p style={{ fontSize: 13 }}>
            Your saved aesthetics, all in one place.
          </p>

          {saved.length === 0 ? (
            <div style={{
              ...cardStyle,
              textAlign: 'center',
              padding: 35
            }}>
              <h1>✳</h1>
              <b>NOTHING SAVED YET.</b>
              <p style={{ fontSize: 12 }}>
                Your next favourite look is waiting.
              </p>
            </div>
          ) : (
            saved.map((s, i) => (
              <div key={i} style={{
                ...cardStyle,
                background: outfits.find(o => o.name === s)?.color || colors.green,
                color: colors.white,
                display: 'flex',
                justifyContent: 'space-between'
              }}>
                <b>✦ {s}</b>
                <button
                  onClick={() => setSaved(saved.filter((_, index) => index !== i))}
                  style={{
                    background: 'transparent',
                    border: 0,
                    color: colors.white,
                    cursor: 'pointer'
                  }}
                >
                  REMOVE ×
                </button>
              </div>
            ))
          )}
        </>}

      </main>

      <footer style={{
        background: colors.green,
        color: colors.cream,
        textAlign: 'center',
        padding: 25,
        marginTop: 25
      }}>
        <h2 style={{ letterSpacing: 3 }}>MATCHMUSE®</h2>
        <p style={{ fontSize: 10, letterSpacing: 2 }}>
          EXPRESS YOURSELF. OWN YOUR STYLE.
        </p>
        <p style={{ color: '#C4BBA8', fontSize: 10 }}>
          © 2026 MATCHMUSE STUDIO
        </p>
      </footer>

    </div>
  )
}
