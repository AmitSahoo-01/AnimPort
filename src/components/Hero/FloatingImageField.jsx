import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import FloatingImage from './FloatingImage';
import { imageConfigs } from './imageConfigs';
import './Hero.css';

// 18 Spatially non-overlapping predefined viewport slots
const NON_OVERLAPPING_SLOTS = [
  { id: 0, x: 4, y: 5, depth: 0.85 },    // Top Left Edge
  { id: 1, x: 18, y: 10, depth: 0.45 },   // Top Left Mid
  { id: 2, x: 34, y: 6, depth: 0.7 },     // Top Center Left
  { id: 3, x: 52, y: 5, depth: 0.35 },    // Top Center Right
  { id: 4, x: 70, y: 8, depth: 0.8 },     // Top Right Mid
  { id: 5, x: 86, y: 6, depth: 0.95 },    // Top Right Edge
  
  { id: 6, x: 3, y: 32, depth: 0.75 },    // Mid Left Edge
  { id: 7, x: 16, y: 38, depth: 0.35 },   // Mid Left Near Text
  { id: 8, x: 72, y: 36, depth: 0.4 },    // Mid Right Near Text
  { id: 9, x: 87, y: 32, depth: 0.9 },    // Mid Right Edge
  
  { id: 10, x: 22, y: 55, depth: 0.3 },   // Low Left Behind Text
  { id: 11, x: 70, y: 55, depth: 0.65 },  // Low Right Flank Text
  
  { id: 12, x: 4, y: 72, depth: 0.8 },    // Bottom Left Edge
  { id: 13, x: 18, y: 76, depth: 0.5 },   // Bottom Left Mid
  { id: 14, x: 35, y: 80, depth: 0.6 },   // Bottom Center Left
  { id: 15, x: 56, y: 82, depth: 0.7 },   // Bottom Center Right
  { id: 16, x: 72, y: 76, depth: 0.85 },  // Bottom Right Mid
  { id: 17, x: 86, y: 72, depth: 0.9 },   // Bottom Right Edge
];

const FloatingImageField = ({ heroRef }) => {
  const imageOuterRefs = useRef([]);
  const imageInnerRefs = useRef([]);
  const activeSlotsRef = useRef(new Map()); // Maps cardIndex -> slotId

  useEffect(() => {
    const validOuterRefs = imageOuterRefs.current.filter(Boolean);
    const validInnerRefs = imageInnerRefs.current.filter(Boolean);

    // Initialize initial slot assignments (each card gets its unique initial slot)
    validOuterRefs.forEach((_, idx) => {
      activeSlotsRef.current.set(idx, idx % NON_OVERLAPPING_SLOTS.length);
    });

    const ctx = gsap.context(() => {
      // -----------------------------------------------------------------
      // DOWNWARD FALL + COLLISION-FREE NON-OVERLAPPING SLOT RELOCATION
      // -----------------------------------------------------------------
      validOuterRefs.forEach((outerEl, idx) => {
        const innerEl = validInnerRefs[idx];
        const item = imageConfigs[idx];
        if (!item || !innerEl) return;

        // Function to run downward fall & relocate to a non-overlapping free slot
        const runNonOverlappingFallCycle = (delaySeconds = 0) => {
          // Set initial state for current assigned slot
          const currentSlotId = activeSlotsRef.current.get(idx);
          const currentSlot = NON_OVERLAPPING_SLOTS[currentSlotId] || NON_OVERLAPPING_SLOTS[0];

          // Set element position based on current claimed slot
          outerEl.style.left = `${currentSlot.x}vw`;
          outerEl.style.top = `${currentSlot.y}vh`;
          outerEl.setAttribute('data-depth', currentSlot.depth);

          gsap.set(outerEl, { opacity: 0 });
          gsap.set(innerEl, {
            x: 0,                           // Strictly NO left/right movement
            y: -140,                        // Falling DOWNWARDS from above
            scale: (item.scale || 1) * 0.75,
            rotation: item.rotation || 0,
          });

          const fallTl = gsap.timeline({
            delay: delaySeconds,
          });

          // Step 1: Fade opacity 0 -> targetOpacity while falling DOWNWARDS
          fallTl.to(
            outerEl,
            {
              opacity: item.opacity,
              duration: 1.6 * (1 / (item.speed || 1)),
              ease: 'power2.out',
            },
            0
          );

          // Step 2: Fall DOWNWARDS into target slot
          fallTl.to(
            innerEl,
            {
              y: 0,
              scale: item.scale || 1,
              duration: 1.7 * (1 / (item.speed || 1)),
              ease: 'power2.out',
              onComplete: () => {
                // Step 3: Gentle vertical drop while active in slot (5s - 10s)
                const dropDistance = 25;
                const activeDuration = 5.0 + Math.random() * 5.0;

                const verticalDropTween = gsap.to(innerEl, {
                  y: `+=${dropDistance}`,
                  duration: activeDuration,
                  ease: 'none',
                });

                // Step 4: Fade out and move to a FREE (UNOCCUPIED) slot
                gsap.delayedCall(activeDuration, () => {
                  verticalDropTween.kill();

                  // Fade out & scale down into background
                  gsap.to(outerEl, {
                    opacity: 0,
                    duration: 0.9,
                    ease: 'power2.in',
                  });

                  gsap.to(innerEl, {
                    scale: (item.scale || 1) * 0.3,
                    duration: 0.9,
                    ease: 'power2.in',
                    onComplete: () => {
                      // FIND CURRENTLY OCCUPIED SLOTS BY OTHER ACTIVE CARDS
                      const occupiedSlotIds = new Set(
                        Array.from(activeSlotsRef.current.entries())
                          .filter(([cardIdx, _]) => cardIdx !== idx)
                          .map(([_, slotId]) => slotId)
                      );

                      // FILTER FREE SLOTS THAT ARE NOT OCCUPIED BY ANY OTHER CARD
                      const freeSlots = NON_OVERLAPPING_SLOTS.filter(
                        (s) => !occupiedSlotIds.has(s.id)
                      );

                      // Pick a random free slot (or fallback to previous)
                      const nextSlot =
                        freeSlots.length > 0
                          ? freeSlots[Math.floor(Math.random() * freeSlots.length)]
                          : currentSlot;

                      // Claim new slot for this card
                      activeSlotsRef.current.set(idx, nextSlot.id);

                      // Re-trigger downward fall cycle at the NEW non-overlapping slot!
                      const pauseBeforeReappear = 0.5 + Math.random() * 1.5;
                      runNonOverlappingFallCycle(pauseBeforeReappear);
                    },
                  });
                });
              },
            },
            0
          );
        };

        // Initial staggered launch for each card
        const initialDelay = 0.1 + idx * 0.25;
        runNonOverlappingFallCycle(initialDelay);
      });

      // -----------------------------------------------------------------
      // VERTICAL-ONLY CURSOR PARALLAX (NO HORIZONTAL DRIFT)
      // -----------------------------------------------------------------
      const quickToYMap = new Map();

      validOuterRefs.forEach((outerEl) => {
        quickToYMap.set(
          outerEl,
          gsap.quickTo(outerEl, 'y', { duration: 1.2, ease: 'power2.out' })
        );
      });

      const handleMouseMove = (e) => {
        if (!heroRef || !heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

        validOuterRefs.forEach((outerEl) => {
          const depthAttr = parseFloat(outerEl.getAttribute('data-depth')) || 0.5;
          const maxParallaxPx = 36;
          const targetY = normY * depthAttr * maxParallaxPx;

          const quickY = quickToYMap.get(outerEl);
          if (quickY) quickY(targetY);
        });
      };

      const heroEl = heroRef.current;
      if (heroEl) {
        heroEl.addEventListener('mousemove', handleMouseMove);
      }

      return () => {
        if (heroEl) {
          heroEl.removeEventListener('mousemove', handleMouseMove);
        }
      };
    }, heroRef);

    return () => ctx.revert();
  }, [heroRef]);

  return (
    <div className="floating-image-field">
      {imageConfigs.map((item, index) => (
        <FloatingImage
          key={item.id}
          {...item}
          ref={(el) => {
            if (el) {
              imageOuterRefs.current[index] = el;
              imageInnerRefs.current[index] = el.querySelector('.floating-image-inner');
            }
          }}
        />
      ))}
    </div>
  );
};

export default FloatingImageField;
