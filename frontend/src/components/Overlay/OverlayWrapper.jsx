import React, { useRef } from 'react';
import Draggable from 'react-draggable';
import { ResizableBox } from 'react-resizable';
import 'react-resizable/css/styles.css';
import './Overlay.css';

const OverlayWrapper = ({
    overlay,
    isSelected,
    onSelect,
    onPositionChange,
    onSizeChange,
    containerRef,
}) => {
    const nodeRef = useRef(null);

    const handleDragStop = (e, data) => {
        onPositionChange(overlay.id, { x: data.x, y: data.y });
    };

    const handleResize = (e, { size }) => {
        onSizeChange(overlay.id, { width: size.width, height: size.height });
    };

    const handleClick = (e) => {
        e.stopPropagation();
        onSelect(overlay);
    };

    // Safety checks for overlay data
    if (!overlay || !overlay.position || !overlay.size) {
        console.warn('Invalid overlay data:', overlay);
        return null;
    }

    const renderContent = () => {
        if (overlay.type === 'image') {
            return (
                <img
                    src={overlay.content}
                    alt="Overlay"
                    className="overlay-image"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        borderRadius: overlay.style?.borderRadius || '8px',
                    }}
                    draggable={false}
                />
            );
        }

        return (
            <div
                className="overlay-text"
                style={{
                    fontSize: overlay.style?.fontSize || '24px',
                    fontFamily: overlay.style?.fontFamily || 'Arial, sans-serif',
                    color: overlay.style?.color || '#ffffff',
                    backgroundColor: overlay.style?.backgroundColor || 'rgba(0, 0, 0, 0.5)',
                    fontWeight: overlay.style?.fontWeight || 'normal',
                    textAlign: overlay.style?.textAlign || 'center',
                    borderRadius: overlay.style?.borderRadius || '8px',
                    padding: overlay.style?.padding || '10px',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    wordBreak: 'break-word',
                    overflow: 'hidden',
                }}
            >
                {overlay.content}
            </div>
        );
    };

    // Custom resize handle component
    const ResizeHandle = React.forwardRef((props, ref) => {
        const { handleAxis, ...restProps } = props;
        return (
            <div
                ref={ref}
                className={`custom-resize-handle custom-resize-handle-${handleAxis}`}
                {...restProps}
            />
        );
    });

    return (
        <Draggable
            nodeRef={nodeRef}
            position={{ x: overlay.position.x || 0, y: overlay.position.y || 0 }}
            onStop={handleDragStop}
            bounds="parent"
            cancel=".custom-resize-handle"
        >
            <div
                ref={nodeRef}
                className={`overlay-wrapper ${isSelected ? 'selected' : ''}`}
                onClick={handleClick}
                style={{
                    position: 'absolute',
                    zIndex: overlay.zIndex || 1,
                    opacity: overlay.visible !== false ? 1 : 0.3,
                }}
            >
                <ResizableBox
                    width={overlay.size.width || 200}
                    height={overlay.size.height || 100}
                    onResizeStop={handleResize}
                    minConstraints={[80, 40]}
                    maxConstraints={[600, 400]}
                    resizeHandles={isSelected ? ['se'] : []}
                    handle={<ResizeHandle />}
                >
                    <div
                        className="overlay-content"
                        style={{
                            width: '100%',
                            height: '100%',
                            cursor: 'move',
                        }}
                    >
                        {renderContent()}
                    </div>
                </ResizableBox>

                {/* Type indicator */}
                {isSelected && (
                    <div className="overlay-type-badge">
                        {overlay.type === 'image' ? '🖼️' : '📝'}
                    </div>
                )}
            </div>
        </Draggable>
    );
};

export default OverlayWrapper;
