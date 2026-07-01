export function SectionNav({ href, label, direction = 'down' }) {
  const arrowClass = direction === 'up' ? 'arrow rotateUp' : 'arrow rotateDown'

  return (
    <div className="buttonNextSection">
      <span>
        <a href={href}>
          {direction === 'down' ? (
            <>
              <span className={arrowClass}></span>
              <p></p>
              {label}
            </>
          ) : (
            <>
              {label}
              <p></p>
              <span className={arrowClass}></span>
            </>
          )}
        </a>
      </span>
    </div>
  )
}
