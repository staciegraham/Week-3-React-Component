import React from 'react';

// Reusable Image component
function Image(props) {
  return (
    <div>
      <img 
        src={props.src} 
        width={props.width} 
        alt="cartoon" 
        style={{ margin: '10px', borderRadius: '8px' }}
      />
    </div>
  );
}

export default Image;