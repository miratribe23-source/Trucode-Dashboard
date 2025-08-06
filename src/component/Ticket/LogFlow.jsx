  import React, { useEffect, useState } from 'react';
 import ReactFlow, {
   MarkerType,
   Background,
   Controls,
   ReactFlowProvider,
   useReactFlow,
   Handle,
   Position,
 } from 'reactflow';
 import 'reactflow/dist/style.css';
 import { fielUrl } from '../../config/url';
 import Imageview from '../imageview/Imageview';
 import NoDataFound from "../UiComponents/NoDataFound"
 
 
 const LabelWithImageNode = ({ data }) => {
   const handleClick = () => {
     if (data.img && data.onImageClick) {
       data.onImageClick(data.img);
     }
   };
 
   return (
     <div
       style={{
         display: 'flex',
         alignItems: 'center',
         justifyContent: 'space-between',
         background: '#f97316',
         color: 'white',
         padding: 10,
         borderRadius: 6,
         width: 250,
         fontWeight: 'bold',
         position: 'relative',
       }}
     >
       <Handle type="target" position={Position.Left} style={{ background: '#555' }} />
       <div style={{ whiteSpace: 'pre-line', fontSize: '1.2rem' }}>{data.label}</div>
       {data.img && (
         <img
           src={data.img}
           alt="step"
           style={{ width: 70, height: 70, marginLeft: 10, borderRadius: 4, cursor: 'pointer' }}
           onClick={handleClick}
         />
       )}
       <Handle type="source" position={Position.Right} style={{ background: '#555' }} />
     </div>
   );
 };
 
 const FlowContent = ({ steps }) => {
   const { fitView } = useReactFlow();
   const [selectedImage, setSelectedImage] = useState(null);
 
   const onImageClick = (imgUrl) => {
     setSelectedImage(imgUrl);
    
   };
 
   const nodes = [];
   const edges = [];
 
   const leftX = 0;
   const rightBaseX = 300;
   const rightGapX = 300;
   const rightGapY = 220;
   let currentY = 0;
 
   let i = 0;
   while (i < steps.length) {
     const step = steps[i];
 
     if (step.category === 'flow' && step.data?.[0]?.title) {
       const label = step.data[0]?.title;
       const nodeId = step.id.toString();
       const img = step.data[0].media;
 
       nodes.push({
         id: nodeId,
         data: { label, onImageClick },
         position: { x: leftX, y: currentY },
         style: {
           background: '#9333ea',
           color: 'white',
           padding: 10,
           borderRadius: 8,
           width: 250,
           textAlign: 'center',
           fontWeight: 'bold',
           whiteSpace: 'pre-line',
           fontSize: '1.2rem',
         },
         sourcePosition: 'right',
         targetPosition: 'left',
       });
 
       let rightCount = 0;
       let maxRightY = currentY;
 
       const rightStartIndex = i + 1;
       let j = rightStartIndex;
 
       while (
         j < steps.length &&
         !(steps[j].category === 'flow' && steps[j].data?.[0]?.title)
       ) {
         const rightStep = steps[j];
         const img = rightStep.uploaded_image
           ? `${fielUrl}${rightStep.uploaded_image}`
           : null;
 
         const label = rightStep.data?.[0]?.title
           ? `${rightStep.data[0].title}\n${rightStep.flowchart_code || ''}`
           : rightStep.data?.[0]?.description || '';
 
         const col = rightCount % 2;
         const row = Math.floor(rightCount / 2);
         const x = rightBaseX + col * rightGapX;
         const y = currentY + row * rightGapY;
 
         nodes.push({
           id: rightStep.id.toString(),
           type: 'labelWithImage',
           data: { label, img, onImageClick },
           position: { x, y },
           sourcePosition: 'bottom',
           targetPosition: 'top',
         });
 
         maxRightY = Math.max(maxRightY, y);
         rightCount++;
         j++;
       }
 
       currentY = maxRightY + rightGapY;
       i = j;
     } else {
       i++;
     }
   }
 
   for (let k = 0; k < steps.length - 1; k++) {
     const sourceStep = steps[k];
     const targetStep = steps[k + 1];
 
     if (sourceStep?.id && targetStep?.id) {
       edges.push({
         id: `e-${sourceStep.id}-${targetStep.id}`,
         source: sourceStep.id.toString(),
         target: targetStep.id.toString(),
         label: sourceStep.condition || '',
         animated: true,
         style: { stroke: '#16a34a', strokeWidth: 3 },
         markerEnd: { type: MarkerType.ArrowClosed },
       });
     }
   }
 
   useEffect(() => {
     if (nodes.length > 0) {
       fitView({ padding: 0.2 });
     }
   }, [nodes, fitView]);
   
 
   return (
     <>
       <ReactFlow
         nodes={nodes}
         edges={edges}
         fitView={false}
         nodeTypes={{ labelWithImage: LabelWithImageNode }}
       >
         <Background gap={16} color="#ccc" />
         <Controls />
       </ReactFlow>
       {selectedImage && (
         <div style={{ marginTop: 20, padding: 10, background: '#eee', borderRadius: 6 }}>
           <strong>Clicked image URL:</strong> {selectedImage}
         </div>
       )}
 
       {selectedImage && (
          <Imageview
           imageSrc={selectedImage}
           onClose={() => setSelectedImage(null)}
         />
 
       )
 
       }
     </>
   );
 };
 
 const LogFlow = ({ logTracker }) => {
   const steps = logTracker || [];
   return (
 
    <div
   style={{
     width: '100%',
     height: '800px',
     display: 'flex',
     justifyContent: 'center',
     alignItems: 'center',
   }}
 >
   {steps.length > 0 ? (
     <ReactFlowProvider>
       <FlowContent steps={steps} />
     </ReactFlowProvider>
   ) : (
     <NoDataFound />
   )}
 </div>
 
   );
 };
 
 export default LogFlow;
 