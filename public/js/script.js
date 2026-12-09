/**
 * ALH Productions - JavaScript
 * Animations, navigation, carousel, modal de réservation
 */

document.addEventListener('DOMContentLoaded', function() {
    // ==================== VARIABLES ====================
    const header = document.getElementById('header');
    const nav = document.getElementById('nav');
    const menuToggle = document.getElementById('menu-toggle');
    const modal = document.getElementById('modal-reservation');
    const btnReservation = document.getElementById('btn-reservation');
    const ctaReservation = document.getElementById('cta-reservation');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = modal ? modal.querySelector('.modal-overlay') : null;
    const reservationForm = document.getElementById('reservation-form');

    // ==================== HEADER SCROLL ====================
    let lastScroll = 0;
    const scrollThreshold = 100;

    function handleHeaderScroll() {
        const currentScroll = window.pageYOffset;

        // Ajouter une ombre quand on scroll
        if (currentScroll > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Cacher/Montrer le header selon la direction du scroll
        if (currentScroll > scrollThreshold) {
            if (currentScroll > lastScroll) {
                // Scroll vers le bas - cacher le header
                header.classList.add('hidden');
            } else {
                // Scroll vers le haut - montrer le header
                header.classList.remove('hidden');
            }
        } else {
            // En haut de page - toujours montrer le header
            header.classList.remove('hidden');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleHeaderScroll);

    // ==================== MENU MOBILE ====================
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
        });

        // Fermer le menu au clic sur un lien
        const navLinks = nav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ==================== MODAL RÉSERVATION ====================
    function openModal() {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Définir la date minimale à aujourd'hui
            const dateInput = document.getElementById('reservation-date');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.setAttribute('min', today);
            }
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (btnReservation) {
        btnReservation.addEventListener('click', openModal);
    }

    if (ctaReservation) {
        ctaReservation.addEventListener('click', openModal);
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Fermer avec Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Vérifier si on revient après un envoi réussi (FormSubmit)
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        // Afficher un message de confirmation
        setTimeout(function() {
            alert('Merci ! Votre demande a bien été envoyée. Je vous recontacterai dans les plus brefs délais.');
            // Nettoyer l'URL
            window.history.replaceState({}, document.title, window.location.pathname);
        }, 500);
    }

    // Gestion du formulaire - définir la date minimale à l'ouverture
    if (reservationForm) {
        const dateInput = document.getElementById('reservation-date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
    }

    // ==================== TÉMOIGNAGES - PAGINATION ====================
    var tGrid = document.getElementById('testimonials-grid');
    var tPrev = document.getElementById('testimonials-prev');
    var tNext = document.getElementById('testimonials-next');
    var tDotsContainer = document.getElementById('testimonials-dots');

    if (tGrid && tPrev && tNext && tDotsContainer) {
        var tCards = tGrid.querySelectorAll('.testimonial-card');
        function getCardsPerPage() { return window.innerWidth <= 768 ? 1 : 2; }
        var CARDS_PER_PAGE = getCardsPerPage();
        var tCurrentPage = 0;
        var tTotalPages = Math.ceil(tCards.length / CARDS_PER_PAGE);
        var tIsAnimating = false;
        var tDots;

        function rebuildDots() {
            tDotsContainer.innerHTML = '';
            for (var d = 0; d < tTotalPages; d++) {
                var dot = document.createElement('button');
                dot.className = 'testimonials-dot' + (d === tCurrentPage ? ' active' : '');
                dot.setAttribute('aria-label', 'Page ' + (d + 1));
                (function(pageIndex) {
                    dot.addEventListener('click', function() { goToTestimonialPage(pageIndex); });
                })(d);
                tDotsContainer.appendChild(dot);
            }
            tDots = tDotsContainer.querySelectorAll('.testimonials-dot');
        }

        rebuildDots();

        function showTestimonialPage(page, animate) {
            var start = page * CARDS_PER_PAGE;
            var end = start + CARDS_PER_PAGE;

            tCards.forEach(function(card, i) {
                if (i >= start && i < end) {
                    card.classList.add('testimonial-visible');
                    if (animate) {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        var delay = (i - start) * 80;
                        setTimeout(function() {
                            card.style.opacity = '';
                            card.style.transform = '';
                        }, delay + 30);
                    }
                } else {
                    card.classList.remove('testimonial-visible');
                }
            });

            // Update dots
            tDots.forEach(function(dot, i) {
                dot.classList.toggle('active', i === page);
            });

            // Update arrows
            tPrev.disabled = (page === 0);
            tNext.disabled = (page === tTotalPages - 1);
        }

        function goToTestimonialPage(page) {
            if (page === tCurrentPage || tIsAnimating || page < 0 || page >= tTotalPages) return;
            tIsAnimating = true;

            // Fade out current cards
            var currentStart = tCurrentPage * CARDS_PER_PAGE;
            var currentEnd = currentStart + CARDS_PER_PAGE;
            var visibleCards = [];
            tCards.forEach(function(card, i) {
                if (i >= currentStart && i < currentEnd) {
                    visibleCards.push(card);
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(-15px)';
                }
            });

            setTimeout(function() {
                // Hide old, show new
                visibleCards.forEach(function(card) {
                    card.classList.remove('testimonial-visible');
                    card.style.opacity = '';
                    card.style.transform = '';
                });

                tCurrentPage = page;
                showTestimonialPage(tCurrentPage, true);

                setTimeout(function() {
                    tIsAnimating = false;
                }, CARDS_PER_PAGE * 80 + 100);
            }, 350);
        }

        tPrev.addEventListener('click', function() { goToTestimonialPage(tCurrentPage - 1); });
        tNext.addEventListener('click', function() { goToTestimonialPage(tCurrentPage + 1); });

        // Verrouille la hauteur de la grille sur la page la plus haute pour qu'elle
        // ne bouge jamais en changeant de page
        function lockTestimonialsHeight() {
            tGrid.style.minHeight = '';
            var maxH = 0;
            for (var p = 0; p < tTotalPages; p++) {
                tCards.forEach(function(card, i) {
                    var s = p * CARDS_PER_PAGE;
                    card.classList.toggle('testimonial-visible', i >= s && i < s + CARDS_PER_PAGE);
                });
                if (tGrid.offsetHeight > maxH) maxH = tGrid.offsetHeight;
            }
            showTestimonialPage(tCurrentPage, false);
            tGrid.style.minHeight = maxH + 'px';
        }

        // Initial display (no animation)
        showTestimonialPage(0, false);
        lockTestimonialsHeight();

        var tResizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(tResizeTimer);
            tResizeTimer = setTimeout(function() {
                var newCardsPerPage = getCardsPerPage();
                if (newCardsPerPage !== CARDS_PER_PAGE) {
                    CARDS_PER_PAGE = newCardsPerPage;
                    tTotalPages = Math.ceil(tCards.length / CARDS_PER_PAGE);
                    tCurrentPage = 0;
                    rebuildDots();
                }
                lockTestimonialsHeight();
            }, 200);
        });

        // ==================== BALAYAGE TACTILE (le témoignage suivant/précédent glisse
        // et apparaît à l'écran pendant le geste, comme les flèches mais au doigt) ====================
        var gDragging = false, gDirLocked = null, gMoved = false, gAxis = 'x';
        var gStartX, gStartY, gLastX, gLastY, gLastT, gVelocity, gDx = 0;
        var gHasNeighbor = false, gDirSign = 0, gTargetPage = -1, gContainerSize = 0;
        var gCurrentCards = [], gIncomingCards = [];
        var gScrollLocked = false, gBodyOverflowBefore = '', gHtmlOverflowBefore = '';

        // Verrou "dur" du scroll de la page pendant un balayage vertical : sur Safari iOS,
        // touch-action:none + preventDefault() sur l'élément ne suffisent pas toujours à
        // empêcher le scroll de la page de "passer au travers" ; on coupe donc directement
        // le scroll au niveau html/body le temps du geste, sans jamais toucher scrollTop.
        function lockPageScroll() {
            if (gScrollLocked) return;
            gScrollLocked = true;
            gBodyOverflowBefore = document.body.style.overflow;
            gHtmlOverflowBefore = document.documentElement.style.overflow;
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        }

        function unlockPageScroll() {
            if (!gScrollLocked) return;
            gScrollLocked = false;
            document.body.style.overflow = gBodyOverflowBefore;
            document.documentElement.style.overflow = gHtmlOverflowBefore;
        }

        function cardsForPage(page) {
            var start = page * CARDS_PER_PAGE;
            var end = start + CARDS_PER_PAGE;
            var arr = [];
            tCards.forEach(function(card, i) {
                if (i >= start && i < end) arr.push(card);
            });
            return arr;
        }

        function setTranslate(card, value) {
            card.style.transform = (gAxis === 'y' ? 'translateY(' : 'translateX(') + value + 'px)';
        }

        // dirSign : 1 = on balaye vers la gauche/le haut (page suivante, arrive par l'autre côté)
        //          -1 = on balaye vers la droite/le bas (page précédente, arrive par l'autre côté)
        function prepareDrag(dirSign) {
            var targetPage = tCurrentPage + dirSign;
            if (targetPage < 0 || targetPage >= tTotalPages) return false;

            gDirSign = dirSign;
            gTargetPage = targetPage;
            gContainerSize = gAxis === 'y' ? tGrid.offsetHeight : tGrid.offsetWidth;
            gCurrentCards = cardsForPage(tCurrentPage);
            gIncomingCards = cardsForPage(targetPage);

            gCurrentCards.concat(gIncomingCards).forEach(function(card) {
                card.style.transition = 'none';
                card.style.position = 'absolute';
                card.style.top = '0';
                card.style.left = '0';
                card.style.width = '100%';
            });

            gIncomingCards.forEach(function(card) {
                card.classList.add('testimonial-visible');
                card.style.opacity = '1';
                setTranslate(card, gDirSign * gContainerSize);
            });

            return true;
        }

        function cleanupDragCards() {
            gCurrentCards.concat(gIncomingCards).forEach(function(card) {
                card.style.transition = '';
                card.style.position = '';
                card.style.top = '';
                card.style.left = '';
                card.style.width = '';
                card.style.transform = '';
                card.style.opacity = '';
            });
            gCurrentCards = [];
            gIncomingCards = [];
            gHasNeighbor = false;
        }

        tGrid.addEventListener('touchstart', function(e) {
            if (e.touches.length !== 1 || tIsAnimating) return;
            gDragging = true;
            gDirLocked = null;
            gMoved = false;
            gHasNeighbor = false;
            gDx = 0;
            gStartX = e.touches[0].clientX;
            gStartY = e.touches[0].clientY;
            gLastX = gStartX;
            gLastY = gStartY;
            gLastT = performance.now();
            gVelocity = 0;
        }, { passive: true });

        tGrid.addEventListener('touchmove', function(e) {
            if (!gDragging) return;
            var x = e.touches[0].clientX;
            var y = e.touches[0].clientY;
            var dx = x - gStartX;
            var dy = y - gStartY;

            if (gDirLocked === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
                gDirLocked = Math.abs(dx) > Math.abs(dy) ? 'h' : 'v';
                gAxis = gDirLocked === 'h' ? 'x' : 'y';
                if (gDirLocked === 'v') lockPageScroll();
                var primary = gAxis === 'x' ? dx : dy;
                gHasNeighbor = prepareDrag(primary < 0 ? 1 : -1);
            }

            gMoved = true;
            e.preventDefault();
            var now = performance.now();
            var dt = now - gLastT || 16;
            var primaryPos = gAxis === 'x' ? x : y;
            var primaryLast = gAxis === 'x' ? gLastX : gLastY;
            gVelocity = (primaryPos - primaryLast) / dt;
            gLastX = x;
            gLastY = y;
            gLastT = now;
            gDx = gAxis === 'x' ? dx : dy;

            if (gHasNeighbor) {
                gCurrentCards.forEach(function(card) {
                    setTranslate(card, gDx);
                });
                gIncomingCards.forEach(function(card) {
                    setTranslate(card, gDx + gDirSign * gContainerSize);
                });
            } else {
                // Pas de voisin dans ce sens (première/dernière page) : léger élastique
                tGrid.style.transition = 'none';
                setTranslate(tGrid, gDx * 0.3);
            }
        }, { passive: false });

        function endGridDrag() {
            if (!gDragging) return;
            gDragging = false;
            unlockPageScroll();

            if (gDirLocked === null) {
                return;
            }
            gDirLocked = null;

            if (!gHasNeighbor) {
                tGrid.style.transition = 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)';
                setTranslate(tGrid, 0);
                return;
            }

            var threshold = Math.max(50, gContainerSize * 0.2);
            var commit = Math.abs(gDx) > threshold || Math.abs(gVelocity) > 0.5;
            var duration = 300;

            gCurrentCards.concat(gIncomingCards).forEach(function(card) {
                card.style.transition = 'transform ' + duration + 'ms cubic-bezier(0.22, 1, 0.36, 1)';
            });

            if (commit) {
                gCurrentCards.forEach(function(card) {
                    setTranslate(card, -gDirSign * gContainerSize);
                });
                gIncomingCards.forEach(function(card) {
                    setTranslate(card, 0);
                });
            } else {
                gCurrentCards.forEach(function(card) {
                    setTranslate(card, 0);
                });
                gIncomingCards.forEach(function(card) {
                    setTranslate(card, gDirSign * gContainerSize);
                });
            }

            tIsAnimating = true;
            var targetPage = gTargetPage;
            setTimeout(function() {
                if (commit) tCurrentPage = targetPage;
                cleanupDragCards();
                showTestimonialPage(tCurrentPage, false);
                tIsAnimating = false;
            }, duration + 20);

            gDx = 0;
        }

        tGrid.addEventListener('touchend', endGridDrag);
        tGrid.addEventListener('touchcancel', endGridDrag);

        // Filet de sécurité : certains navigateurs mobiles (Safari iOS en particulier)
        // laissent parfois remonter le scroll de la page au-dessus de "touch-action: none"
        // et du preventDefault() posé sur #testimonials-grid. On le bloque donc aussi en
        // phase de capture sur tout le document pendant qu'un balayage vertical est en cours.
        document.addEventListener('touchmove', function(e) {
            if (gDragging && gDirLocked === 'v') {
                e.preventDefault();
            }
        }, { passive: false, capture: true });

        // Empêche le clic/toggle de texte accidentel après un balayage
        tGrid.addEventListener('click', function(e) {
            if (gMoved) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);
    }

    // ==================== TÉMOIGNAGES - LIRE LA SUITE (modal) ====================
    const testimonialModal = document.getElementById('testimonial-modal');

    if (testimonialModal) {
        const tModalOverlay = testimonialModal.querySelector('.testimonial-modal-overlay');
        const tModalContent = testimonialModal.querySelector('.testimonial-modal-content');
        const tModalClose = document.getElementById('testimonial-modal-close');
        const tModalText = document.getElementById('testimonial-modal-text');
        const tModalAvatar = document.getElementById('testimonial-modal-avatar').querySelector('span');
        const tModalName = document.getElementById('testimonial-modal-name');
        const tModalMeta = document.getElementById('testimonial-modal-meta');

        function resetModalDragStyle(animate) {
            tModalContent.style.transition = animate ? 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease' : 'none';
            tModalContent.style.transform = '';
            tModalContent.style.opacity = '';
        }

        function openTestimonialModal(card) {
            const text = card.querySelector('.testimonial-text');
            const avatar = card.querySelector('.author-avatar span');
            const name = card.querySelector('.author-info strong');
            const meta = card.querySelector('.author-info span');

            tModalText.textContent = text ? text.textContent.trim() : '';
            tModalAvatar.textContent = avatar ? avatar.textContent : '';
            tModalName.textContent = name ? name.textContent : '';
            tModalMeta.textContent = meta ? meta.textContent : '';

            resetModalDragStyle(false);
            testimonialModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeTestimonialModal() {
            testimonialModal.classList.remove('active');
            document.body.style.overflow = '';
        }

        document.querySelectorAll('.testimonial-toggle').forEach(function(btn) {
            btn.addEventListener('click', function() {
                openTestimonialModal(this.closest('.testimonial-card'));
            });
        });

        tModalOverlay.addEventListener('click', closeTestimonialModal);
        tModalClose.addEventListener('click', closeTestimonialModal);
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && testimonialModal.classList.contains('active')) {
                closeTestimonialModal();
            }
        });

        // ==================== BALAYER POUR FERMER (uniquement horizontal, pour ne
        // pas gêner le scroll vertical d'un long témoignage) ====================
        var mDragging = false, mDirLocked = null, mStartX, mStartY, mLastX, mLastT, mVelocity, mDx = 0;

        tModalContent.addEventListener('touchstart', function(e) {
            if (e.touches.length !== 1) return;
            mDragging = true;
            mDirLocked = null;
            mDx = 0;
            mStartX = e.touches[0].clientX;
            mStartY = e.touches[0].clientY;
            mLastX = mStartX;
            mLastT = performance.now();
            mVelocity = 0;
            tModalContent.style.transition = 'none';
        }, { passive: true });

        tModalContent.addEventListener('touchmove', function(e) {
            if (!mDragging) return;
            var x = e.touches[0].clientX;
            var y = e.touches[0].clientY;
            var dx = x - mStartX;
            var dy = y - mStartY;

            if (mDirLocked === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
                mDirLocked = Math.abs(dx) > Math.abs(dy) ? 'h' : 'v';
            }
            if (mDirLocked !== 'h') return;

            e.preventDefault();
            var now = performance.now();
            var dt = now - mLastT || 16;
            mVelocity = (x - mLastX) / dt;
            mLastX = x;
            mLastT = now;
            mDx = dx;

            tModalContent.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 20) + 'deg)';
            tModalContent.style.opacity = Math.max(0, 1 - Math.abs(dx) / 320);
        }, { passive: false });

        function endModalDrag() {
            if (!mDragging) return;
            mDragging = false;

            if (mDirLocked !== 'h') {
                mDirLocked = null;
                return;
            }
            mDirLocked = null;

            if (Math.abs(mDx) > 120 || Math.abs(mVelocity) > 0.6) {
                var dir = mDx > 0 ? 1 : -1;
                tModalContent.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
                tModalContent.style.transform = 'translateX(' + dir * window.innerWidth + 'px) rotate(' + dir * 20 + 'deg)';
                tModalContent.style.opacity = '0';
                setTimeout(function() {
                    closeTestimonialModal();
                    resetModalDragStyle(false);
                }, 250);
            } else {
                resetModalDragStyle(true);
            }
        }

        tModalContent.addEventListener('touchend', endModalDrag);
        tModalContent.addEventListener('touchcancel', endModalDrag);
    }

    // ==================== AVIS - ROUE DE TÉMOIGNAGES (page Mariages) ====================
    const qTrack = document.getElementById('quotes-track');
    const qPrev = document.getElementById('quotes-prev');
    const qNext = document.getElementById('quotes-next');
    const qDotsContainer = document.getElementById('quotes-dots');

    if (qTrack && qPrev && qNext && qDotsContainer) {
        // Boucle infinie : on clone plusieurs fois le jeu de témoignages avant et après le jeu
        // réel, pour pouvoir glisser indéfiniment dans les deux sens sans jamais atteindre le
        // bord du DOM (ce qui bloquait le glissement) ni recaler la position en plein mouvement
        // (ce qui créait un saut brutal visible). Le recalage ne se fait qu'une fois le
        // témoignage immobile et centré, moment où le clone est visuellement identique au réel.
        const realSlides = Array.prototype.slice.call(qTrack.querySelectorAll('.quote-slide'));
        const N = realSlides.length;
        const CLONE_LAYERS = 3;
        const REAL_START = N * CLONE_LAYERS;

        // Index, dans le jeu réel, du témoignage qui doit être au centre au chargement
        const INITIAL_REAL_INDEX = 2; // Axelle

        function cloneRealSet() {
            return realSlides.map(function(s) {
                var c = s.cloneNode(true);
                c.classList.add('quote-slide--clone');
                c.setAttribute('aria-hidden', 'true');
                return c;
            });
        }

        for (var layer = 0; layer < CLONE_LAYERS; layer++) {
            var headFrag = document.createDocumentFragment();
            cloneRealSet().forEach(function(c) { headFrag.appendChild(c); });
            qTrack.insertBefore(headFrag, qTrack.firstChild);

            var tailFrag = document.createDocumentFragment();
            cloneRealSet().forEach(function(c) { tailFrag.appendChild(c); });
            qTrack.appendChild(tailFrag);
        }

        const qSlides = Array.prototype.slice.call(qTrack.querySelectorAll('.quote-slide'));

        // Points de pagination (un seul jeu de points, basé sur les témoignages réels)
        realSlides.forEach(function(slide, i) {
            var dot = document.createElement('button');
            dot.className = 'quotes-dot' + (i === INITIAL_REAL_INDEX ? ' active' : '');
            dot.setAttribute('aria-label', 'Témoignage ' + (i + 1));
            dot.addEventListener('click', function() { normalizeLoopPosition(); goToQuote(REAL_START + i); });
            qDotsContainer.appendChild(dot);
        });
        var qDots = qDotsContainer.querySelectorAll('.quotes-dot');

        var qAnimId = null;

        function realIndexOf(extIndex) {
            return ((extIndex % N) + N) % N;
        }

        function closestQuoteIndex() {
            var trackCenter = qTrack.scrollLeft + qTrack.clientWidth / 2;
            var closest = 0;
            var closestDist = Infinity;
            qSlides.forEach(function(slide, i) {
                var dist = Math.abs((slide.offsetLeft + slide.offsetWidth / 2) - trackCenter);
                if (dist < closestDist) {
                    closestDist = dist;
                    closest = i;
                }
            });
            return closest;
        }

        function updateActiveQuote() {
            var real = realIndexOf(closestQuoteIndex());
            qDots.forEach(function(dot, i) {
                dot.classList.toggle('active', i === real);
            });
        }

        // Effet d'aimant : plus une carte est proche du centre, plus elle grandit et s'éclaircit
        function updateMagnet() {
            var trackRect = qTrack.getBoundingClientRect();
            var centerX = trackRect.left + trackRect.width / 2;
            qSlides.forEach(function(slide) {
                var r = slide.getBoundingClientRect();
                var slideCenter = r.left + r.width / 2;
                var dist = Math.abs(slideCenter - centerX);
                var ratio = Math.max(0, 1 - dist / (trackRect.width / 2 + r.width / 2));
                var scale = 0.88 + ratio * 0.12;
                var opacity = 0.45 + ratio * 0.55;
                slide.style.transform = 'scale(' + scale.toFixed(3) + ')';
                slide.style.opacity = opacity.toFixed(3);
            });
        }

        function easeOutQuint(t) {
            return 1 - Math.pow(1 - t, 5);
        }

        // Si le témoignage centré n'est plus dans le jeu réel (au milieu), on se replace
        // instantanément (sans transition, donc invisible, car le clone est identique au vrai
        // témoignage une fois immobile) sur la position EXACTE (mesurée, pas estimée) du
        // témoignage réel équivalent, pour pouvoir continuer à glisser indéfiniment dans les
        // deux sens. On ne fait JAMAIS ça pendant un mouvement (glissement ou inertie) : ce
        // serait un saut brutal visible en plein milieu de l'écran. On ne calcule jamais le
        // décalage via une largeur de bloc estimée (N * clientWidth) : un léger écart
        // d'arrondi entre clones suffit à retomber entre deux témoignages plutôt que pile
        // sur le bon. On utilise donc toujours la position mesurée réelle de la carte cible.
        function normalizeLoopPosition() {
            var closest = closestQuoteIndex();
            if (closest < REAL_START || closest >= REAL_START + N) {
                var canonical = qSlides[REAL_START + realIndexOf(closest)];
                // On coupe la transition CSS pendant ce saut : sinon, comme il est fait après
                // le remise à zéro de la classe "dragging", l'effet d'aimant (scale/opacity)
                // se met à rejouer son animation sur les nouvelles cartes visibles, ce qui
                // donne cette impression de "refresh" au moment du passage Justine/Manon.
                qTrack.classList.add('jumping');
                qTrack.scrollLeft = canonical.offsetLeft + canonical.offsetWidth / 2 - qTrack.clientWidth / 2;
                updateMagnet();
                void qTrack.offsetHeight; // force le navigateur à appliquer le saut avant de réactiver la transition
                requestAnimationFrame(function() {
                    qTrack.classList.remove('jumping');
                });
            } else {
                updateMagnet();
            }
            updateActiveQuote();
        }

        // Anime nous-mêmes le scroll vers une position cible : on garde ainsi un
        // contrôle total sur la fluidité, au lieu de dépendre du scroll natif du navigateur
        function animateScrollTo(target, duration) {
            cancelAnimationFrame(qAnimId);
            var start = qTrack.scrollLeft;
            var change = target - start;
            if (Math.abs(change) < 0.5) {
                normalizeLoopPosition();
                return;
            }
            var startTime = null;

            function step(timestamp) {
                if (startTime === null) startTime = timestamp;
                var progress = Math.min((timestamp - startTime) / duration, 1);
                qTrack.scrollLeft = start + change * easeOutQuint(progress);
                updateMagnet();
                if (progress < 1) {
                    qAnimId = requestAnimationFrame(step);
                } else {
                    normalizeLoopPosition();
                }
            }
            qAnimId = requestAnimationFrame(step);
        }

        function goToQuote(index) {
            var slide = qSlides[index];
            if (!slide) return;
            var target = slide.offsetLeft + slide.offsetWidth / 2 - qTrack.clientWidth / 2;
            animateScrollTo(target, 650);
        }

        qPrev.addEventListener('click', function() { normalizeLoopPosition(); goToQuote(closestQuoteIndex() - 1); });
        qNext.addEventListener('click', function() { normalizeLoopPosition(); goToQuote(closestQuoteIndex() + 1); });

        // Balayage à la souris ou au doigt (glisser pour faire tourner la roue), avec inertie et aimantation au centre
        var qIsDown = false, qStartX, qScrollLeftStart, qMoved;
        var qLastX, qLastT, qVelocity, qInertiaId;

        function startDrag(x) {
            cancelAnimationFrame(qAnimId);
            cancelAnimationFrame(qInertiaId);
            // Un enchaînement rapide de gestes peut annuler une animation avant qu'elle n'ait
            // eu la chance de se recaler dans le jeu réel : on s'assure donc ici, à chaque
            // nouveau geste, de repartir d'une position déjà saine.
            normalizeLoopPosition();
            qIsDown = true;
            qMoved = false;
            qTrack.classList.add('dragging');
            qStartX = x;
            qScrollLeftStart = qTrack.scrollLeft;
            qLastX = x;
            qLastT = performance.now();
            qVelocity = 0;
        }

        function moveDrag(x) {
            if (!qIsDown) return;
            var now = performance.now();
            var dt = now - qLastT || 16;
            qVelocity = (x - qLastX) / dt;
            qLastX = x;
            qLastT = now;
            var walk = x - qStartX;
            if (Math.abs(walk) > 5) qMoved = true;
            qTrack.scrollLeft = qScrollLeftStart - walk;
            updateMagnet();
        }

        qTrack.addEventListener('mousedown', function(e) { startDrag(e.pageX); });

        function endDrag() {
            if (!qIsDown) return;
            qIsDown = false;

            // Petite inertie après relâchement (toujours sans transition CSS pour rester fluide),
            // puis aimantation très progressive sur la carte la plus proche
            var velocity = qVelocity * 14;
            function inertia() {
                if (Math.abs(velocity) < 0.6) {
                    qTrack.classList.remove('dragging');
                    goToQuote(closestQuoteIndex());
                    return;
                }
                qTrack.scrollLeft -= velocity;
                updateMagnet();
                velocity *= 0.92;
                qInertiaId = requestAnimationFrame(inertia);
            }
            cancelAnimationFrame(qInertiaId);
            inertia();
        }

        ['mouseleave', 'mouseup'].forEach(function(evt) {
            qTrack.addEventListener(evt, endDrag);
        });

        qTrack.addEventListener('mousemove', function(e) {
            if (!qIsDown) return;
            e.preventDefault();
            moveDrag(e.pageX);
        });

        // Équivalent tactile (téléphone/tablette) du glisser-déposer à la souris ci-dessus :
        // sans ces écouteurs, le balayage au doigt déclenche le scroll natif du navigateur,
        // qui ignore l'aimantation au centre (updateMagnet/goToQuote) et le recalage de boucle.
        qTrack.addEventListener('touchstart', function(e) {
            startDrag(e.touches[0].pageX);
        }, { passive: true });

        qTrack.addEventListener('touchmove', function(e) {
            if (!qIsDown) return;
            moveDrag(e.touches[0].pageX);
            if (qMoved) e.preventDefault();
        }, { passive: false });

        qTrack.addEventListener('touchend', endDrag);
        qTrack.addEventListener('touchcancel', endDrag);

        // Empêche le clic/toggle de texte accidentel après un glissement
        qTrack.addEventListener('click', function(e) {
            if (qMoved) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);

        // Positionnement initial : le témoignage choisi (Axelle), centré, sans animation
        var initialSlide = qSlides[REAL_START + INITIAL_REAL_INDEX];
        qTrack.scrollLeft = initialSlide.offsetLeft + initialSlide.offsetWidth / 2 - qTrack.clientWidth / 2;
        updateActiveQuote();
        updateMagnet();

        var qResizeTimer;
        window.addEventListener('resize', function() {
            updateMagnet();
            clearTimeout(qResizeTimer);
            qResizeTimer = setTimeout(function() {
                var slide = qSlides[REAL_START + realIndexOf(closestQuoteIndex())];
                qTrack.scrollLeft = slide.offsetLeft + slide.offsetWidth / 2 - qTrack.clientWidth / 2;
                updateMagnet();
            }, 150);
        });
    }

    // ==================== ANIMATIONS AU SCROLL ====================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==================== COMPTEUR ANIMÉ ====================
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.getAttribute('data-count'));
                animateCounter(target, count);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => {
        counterObserver.observe(num);
    });

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const duration = 2000;
        const stepTime = duration / 50;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, stepTime);
    }

    // ==================== SMOOTH SCROLL ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ==================== PARALLAX EFFECT (optionnel) ====================
    const heroContent = document.querySelector('.hero-content');

    if (heroContent) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;

            if (scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${rate}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
            }
        });
    }

    // ==================== VIDÉO HEADER - PAUSE HORS VIEWPORT + VISIBILITÉ ONGLET ====================
    const headerVideo = document.getElementById('header-video');

    if (headerVideo) {
        // Pause/play selon la visibilité dans le viewport
        const videoObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting && !document.hidden) {
                    headerVideo.play().catch(function() {});
                } else {
                    headerVideo.pause();
                }
            });
        }, { threshold: 0.1 });

        videoObserver.observe(headerVideo);

        // Pause quand l'onglet est caché (économie GPU même si visible dans le viewport)
        document.addEventListener('visibilitychange', function() {
            if (document.hidden) {
                headerVideo.pause();
            } else {
                // Relancer uniquement si la vidéo est dans le viewport
                var rect = headerVideo.getBoundingClientRect();
                var inViewport = rect.bottom > 0 && rect.top < window.innerHeight;
                if (inViewport) {
                    headerVideo.play().catch(function() {});
                }
            }
        });
    }

    // ==================== LAZY LOADING VIDEOS (préparation) ====================
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');

    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            const videoEmbed = this.parentElement;
            const videoUrl = this.getAttribute('data-video-url');

            if (videoUrl) {
                const iframe = document.createElement('iframe');
                iframe.src = videoUrl;
                iframe.setAttribute('allowfullscreen', '');
                iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');

                videoEmbed.innerHTML = '';
                videoEmbed.appendChild(iframe);
            }
        });
    });

    // ==================== PRÉCHARGEMENT DES IMAGES ====================
    function preloadImages() {
        const images = document.querySelectorAll('img[data-src]');

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    preloadImages();

    // ==================== DISCIPLINE CARDS HOVER (page sport) ====================
    const disciplineCards = document.querySelectorAll('.discipline-card');

    disciplineCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = 'var(--color-gold)';
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.borderColor = 'var(--color-gray)';
            this.style.transform = 'translateY(0)';
        });
    });

    // ==================== SVG DÉCORATIFS MARIAGE - POSITIONS ALÉATOIRES SANS CHEVAUCHEMENT + PARALLAX ====================
    const decoSvgs = document.querySelectorAll('.deco-svg');
    if (decoSvgs.length > 0) {
        const parallaxSpeeds = [0.05, 0.03, 0.07, 0.04, 0.06, 0.08, 0.035, 0.055, 0.045, 0.065];
        const maxOpacity = 0.18;

        // Grouper les SVGs par section parente
        const sectionGroups = new Map();
        decoSvgs.forEach(function(svg, index) {
            var section = svg.closest('section');
            if (!sectionGroups.has(section)) sectionGroups.set(section, []);
            sectionGroups.get(section).push({ svg: svg, index: index });
        });

        sectionGroups.forEach(function(group, section) {
            var sW = section.offsetWidth;
            var sH = section.offsetHeight;
            var sectionRect = section.getBoundingClientRect();
            var placed = [];

            // Zone interdite réduite : le conteneur central avec marge rétrécie
            var container = section.querySelector('.container');
            if (container) {
                var cRect = container.getBoundingClientRect();
                var shrink = 300;
                placed.push({
                    x: cRect.left - sectionRect.left + shrink,
                    y: cRect.top - sectionRect.top + 40,
                    w: cRect.width - shrink * 2,
                    h: cRect.height - 80
                });
            }

            group.forEach(function(item, i) {
                item.side = (i % 2 === 0) ? 'left' : 'right';
                var svg = item.svg;
                var index = item.index;
                var size, topPx, leftPx, valid;
                var attempts = 0;
                var maxSize = 650;

                do {
                    size = Math.floor(Math.random() * (maxSize - 200)) + 200;
                    var padX = sW * 0.05;
                    var halfW = sW / 2;
                    topPx = Math.random() * (sH - size * 0.5);
                    if (item.side === 'left') {
                        leftPx = padX + Math.random() * Math.max(halfW - size - padX, 0);
                    } else {
                        leftPx = halfW + Math.random() * Math.max(halfW - size - padX, 0);
                    }

                    valid = placed.every(function(p) {
                        var marginX = 200;
                        var marginY = 350;
                        return (leftPx + size < p.x - marginX || leftPx > p.x + p.w + marginX ||
                                topPx + size < p.y - marginY || topPx > p.y + p.h + marginY);
                    });

                    attempts++;
                    if (attempts % 25 === 0) maxSize = Math.max(maxSize - 80, 200);
                } while (!valid && attempts < 500);

                var rotation = Math.floor(Math.random() * 50) - 25;

                svg.style.top = topPx + 'px';
                svg.style.left = leftPx + 'px';
                svg.style.width = size + 'px';
                svg.style.height = size + 'px';

                placed.push({ x: leftPx, y: topPx, w: size, h: size });

                var baseTransform = 'rotate(' + rotation + 'deg)';
                svg.dataset.baseTransform = baseTransform;
                svg.style.transform = baseTransform;
                svg.dataset.speed = (0.04 + Math.random() * 0.09).toFixed(4);
            });
        });

        function updateDecoSvgs() {
            var scrollY = window.pageYOffset;
            var viewportCenter = window.innerHeight / 2;
            var fadeRange = window.innerHeight * 0.55;

            decoSvgs.forEach(function(svg) {
                var rect = svg.getBoundingClientRect();
                var svgCenter = rect.top + rect.height / 2;
                var distance = Math.abs(svgCenter - viewportCenter);
                var opacity = Math.max(0, maxOpacity * (1 - distance / fadeRange));
                svg.style.opacity = opacity;

                var speed = parseFloat(svg.dataset.speed);
                var yOffset = scrollY * speed;
                svg.style.transform = 'translateY(' + yOffset + 'px) ' + svg.dataset.baseTransform;
            });
        }

        updateDecoSvgs();

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateDecoSvgs();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // ==================== COMPTEUR FLOTTANT (page entreprises) ====================
    const floatingCounter = document.getElementById('floating-counter');

    if (floatingCounter) {
        const counterItems = floatingCounter.querySelectorAll('.counter-item');
        const counterValues = floatingCounter.querySelectorAll('.counter-value');
        const countDuration = 10000;
        const pauseAfterCount = 2000;

        // Met à jour les slots individuels (chaque chiffre dans son propre span fixe)
        function updateSlots(v, n) {
            var maxLen = parseInt(v.dataset.maxLen);
            var curStr = Math.floor(n).toLocaleString('fr-FR');
            // Padding gauche avec espaces insécables jusqu'à maxLen
            while (curStr.length < maxLen) curStr = '\u00A0' + curStr;
            var numSlots = v.querySelectorAll('.digit-num');
            for (var i = 0; i < numSlots.length; i++) {
                numSlots[i].textContent = curStr[i];
            }
        }

        function animateCount(counter, onDone) {
            var target = parseInt(counter.getAttribute('data-target'));
            var steps = Math.floor(countDuration / (1000 / 60));
            var step = 0;
            updateSlots(counter, 0);

            function tick() {
                step++;
                var eased = (1 - Math.cos(Math.PI * step / steps)) / 2;
                updateSlots(counter, eased * target);
                if (step < steps) {
                    requestAnimationFrame(tick);
                } else {
                    updateSlots(counter, target);
                    if (onDone) onDone();
                }
            }
            requestAnimationFrame(tick);
        }

        var currentIndex = 0;

        function showCounter(index) {
            var item = counterItems[index];
            var value = counterValues[index];

            item.classList.remove('fade-out');
            item.classList.add('visible');

            setTimeout(function() {
                animateCount(value, function() {
                    setTimeout(function() {
                        // Le suivant commence à apparaître doucement
                        currentIndex = (index + 1) % counterItems.length;
                        showCounter(currentIndex);

                        // L'actuel commence à disparaître un peu après
                        setTimeout(function() {
                            item.classList.add('fade-out');

                            setTimeout(function() {
                                item.classList.remove('visible');
                                item.classList.remove('fade-out');
                                updateSlots(value, 0);
                            }, 1300);
                        }, 400);
                    }, pauseAfterCount);
                });
            }, 400);
        }

        // Crée les slots de chiffres individuels après chargement des polices
        function initCounterSlots() {
            // Facteur de resserrement des chiffres (< 1 = plus serré)
            var digitFactor = 0.88;

            counterValues.forEach(function(v) {
                var target = parseInt(v.getAttribute('data-target'));
                var maxNumStr = target.toLocaleString('fr-FR'); // ex: "50 000"

                // Récupère la font-size en px pour convertir en em (responsif)
                var fontSize = parseFloat(window.getComputedStyle(v).fontSize);

                // Mesure la largeur d'un chiffre, convertie en em
                v.textContent = '0';
                var digitEm = (v.getBoundingClientRect().width * digitFactor / fontSize);

                // Mesure la largeur réelle du séparateur de milliers, convertie en em
                var sepIdx = maxNumStr.search(/\D/);
                var sepEm;
                if (sepIdx >= 0) {
                    v.textContent = maxNumStr[sepIdx];
                    sepEm = v.getBoundingClientRect().width / fontSize;
                    if (sepEm <= 0) sepEm = digitEm * 0.3;
                } else {
                    sepEm = digitEm * 0.3;
                }

                // Mesure la largeur du "+", convertie en em
                v.textContent = '+';
                var plusEm = (v.getBoundingClientRect().width * digitFactor / fontSize);

                // Construire les slots
                v.textContent = '';
                v.style.display = 'inline-flex';
                v.style.alignItems = 'center';
                v.dataset.maxLen = maxNumStr.length;

                // Slot "+" (toujours fixe, jamais modifié)
                var plusSlot = document.createElement('span');
                plusSlot.className = 'digit-slot';
                plusSlot.style.width = plusEm + 'em';
                plusSlot.textContent = '+';
                v.appendChild(plusSlot);

                // Un slot par caractère : largeur adaptée selon chiffre ou séparateur
                for (var i = 0; i < maxNumStr.length; i++) {
                    var slot = document.createElement('span');
                    slot.className = 'digit-slot digit-num';
                    var isDigit = /\d/.test(maxNumStr[i]);
                    slot.style.width = (isDigit ? digitEm : sepEm) + 'em';
                    slot.textContent = '\u00A0';
                    v.appendChild(slot);
                }
            });
        }

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(function() {
                initCounterSlots();
                showCounter(0);
            });
        } else {
            setTimeout(function() {
                initCounterSlots();
                showCounter(0);
            }, 500);
        }

        // Scroll-based opacity: hide on videos, show on other sections
        function updateCounterOpacity() {
            var scrollY = window.pageYOffset;
            var viewportH = window.innerHeight;
            var scrollCenter = scrollY + viewportH / 2;

            var ctaSection = document.querySelector('.cta-section');
            var pageHeader = document.querySelector('.page-header');
            var footer = document.querySelector('.footer');

            var hiddenZones = [];

            if (pageHeader) {
                hiddenZones.push({
                    top: pageHeader.offsetTop,
                    bottom: pageHeader.offsetTop + pageHeader.offsetHeight
                });
            }
            if (ctaSection) {
                hiddenZones.push({
                    top: ctaSection.offsetTop,
                    bottom: ctaSection.offsetTop + ctaSection.offsetHeight
                });
            }
            if (footer) {
                hiddenZones.push({
                    top: footer.offsetTop,
                    bottom: footer.offsetTop + footer.offsetHeight
                });
            }

            var fadeMargin = viewportH * 0.35;
            var opacity = 0.08;

            for (var z = 0; z < hiddenZones.length; z++) {
                var zone = hiddenZones[z];

                if (scrollCenter >= zone.top && scrollCenter <= zone.bottom) {
                    opacity = 0;
                    break;
                }
                if (scrollCenter < zone.top && scrollCenter > zone.top - fadeMargin) {
                    opacity = Math.min(opacity, ((zone.top - scrollCenter) / fadeMargin) * 0.08);
                }
                if (scrollCenter > zone.bottom && scrollCenter < zone.bottom + fadeMargin) {
                    opacity = Math.min(opacity, ((scrollCenter - zone.bottom) / fadeMargin) * 0.08);
                }
            }

            floatingCounter.style.opacity = Math.max(0, opacity);
        }

        updateCounterOpacity();

        var counterTicking = false;
        window.addEventListener('scroll', function() {
            if (!counterTicking) {
                requestAnimationFrame(function() {
                    updateCounterOpacity();
                    counterTicking = false;
                });
                counterTicking = true;
            }
        });
    }

    // ==================== CONSOLE MESSAGE ====================
    console.log(`
    %c ALH Productions
    %c Site créé avec passion par Adrien
    `,
    'color: #c9a962; font-size: 20px; font-weight: bold;',
    'color: #888; font-size: 12px;'
    );

    // ==================== GLOW DOT + TRAÎNÉE (CANVAS) ====================
    const glowWrapper = document.getElementById('glow-wrapper');
    const glowDot = document.getElementById('glow-dot');
    const glowCanvas = document.getElementById('glow-canvas');

    if (glowWrapper && glowDot && glowCanvas) {
        const ctx = glowCanvas.getContext('2d');
        const DURATION = 10000;
        const TRAIL_LENGTH = 400;
        const PADDING = 20; // marge autour du bouton pour le glow
        const startTime = performance.now();

        function perimeterToXY(dist, w, h, perimeter) {
            dist = ((dist % perimeter) + perimeter) % perimeter;
            if (dist <= w / 2) {
                return { x: w / 2 + dist, y: 0 };
            } else if (dist <= w / 2 + h) {
                return { x: w, y: dist - w / 2 };
            } else if (dist <= w / 2 + h + w) {
                return { x: w - (dist - w / 2 - h), y: h };
            } else if (dist <= w / 2 + h + w + h) {
                return { x: 0, y: h - (dist - w / 2 - h - w) };
            } else {
                return { x: dist - (w / 2 + h + w + h), y: 0 };
            }
        }

        function animateGlow(timestamp) {
            const w = glowWrapper.offsetWidth;
            const h = glowWrapper.offsetHeight;
            const perimeter = 2 * w + 2 * h;
            const dpr = window.devicePixelRatio || 1;

            // Ajuster le canvas
            const cw = w + PADDING * 2;
            const ch = h + PADDING * 2;
            if (glowCanvas.width !== cw * dpr || glowCanvas.height !== ch * dpr) {
                glowCanvas.width = cw * dpr;
                glowCanvas.height = ch * dpr;
                glowCanvas.style.width = cw + 'px';
                glowCanvas.style.height = ch + 'px';
                ctx.scale(dpr, dpr);
            }

            ctx.clearRect(0, 0, cw, ch);

            const elapsed = (timestamp - startTime) % DURATION;
            const headDist = (elapsed / DURATION) * perimeter;

            // Positionner le point DOM
            const head = perimeterToXY(headDist, w, h, perimeter);
            glowDot.style.left = head.x + 'px';
            glowDot.style.top = head.y + 'px';

            // Dessiner la traînée sur le canvas
            const steps = 150;
            for (let i = 0; i < steps; i++) {
                const t = i / steps;
                const offset = t * TRAIL_LENGTH;
                const pos = perimeterToXY(headDist - offset, w, h, perimeter);
                const x = pos.x + PADDING;
                const y = pos.y + PADDING;

                const alpha = Math.pow(1 - t, 2);
                const radius = 2 + t * 6;

                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 255, 255, ' + (alpha * 0.4) + ')';
                ctx.shadowColor = 'rgba(255, 255, 255, ' + alpha + ')';
                ctx.shadowBlur = 8 + t * 15;
                ctx.fill();
            }

            // Reset shadow pour éviter les artefacts
            ctx.shadowBlur = 0;

            requestAnimationFrame(animateGlow);
        }

        requestAnimationFrame(animateGlow);
    }

    // ==================== MODAL CALENDRIER DISPONIBILITÉS ====================
    const btnDispo = document.getElementById('btn-dispo');
    const calModal = document.getElementById('cal-modal');
    const calModalClose = document.getElementById('cal-modal-close');
    const calModalOverlay = calModal ? calModal.querySelector('.cal-modal-overlay') : null;

    function openCalModal() {
        if (calModal) {
            calModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeCalModal() {
        if (calModal) {
            calModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (btnDispo) btnDispo.addEventListener('click', openCalModal);
    if (calModalClose) calModalClose.addEventListener('click', closeCalModal);
    if (calModalOverlay) calModalOverlay.addEventListener('click', closeCalModal);

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && calModal && calModal.classList.contains('active')) {
            closeCalModal();
        }
    });

    // ==================== GALERIE PHOTOS (Ma vision) - ZOOM VERS LA SOURIS ====================
    document.querySelectorAll('.vision-gallery-item').forEach(function(item) {
        var img = item.querySelector('img');
        item.addEventListener('mousemove', function(e) {
            var rect = item.getBoundingClientRect();
            var x = ((e.clientX - rect.left) / rect.width) * 100;
            var y = ((e.clientY - rect.top) / rect.height) * 100;
            img.style.transformOrigin = x + '% ' + y + '%';
        });
        item.addEventListener('mouseleave', function() {
            img.style.transformOrigin = '50% 50%';
        });
    });

    // ==================== GALERIE PHOTOS (Ma vision) - LIGHTBOX ====================
    const galleryItems = Array.prototype.slice.call(document.querySelectorAll('.vision-gallery-item'));
    const galleryModal = document.getElementById('gallery-modal');

    if (galleryItems.length && galleryModal) {
        const galleryModalOverlay = galleryModal.querySelector('.modal-overlay');
        const galleryModalClose = document.getElementById('gallery-modal-close');
        const galleryModalImg = document.getElementById('gallery-modal-img');
        const galleryModalPrev = document.getElementById('gallery-modal-prev');
        const galleryModalNext = document.getElementById('gallery-modal-next');
        const galleryImages = [];
        galleryItems.forEach(function(item) {
            var img = item.querySelector('img');
            var alreadyIn = galleryImages.some(function(g) { return g.src === img.src; });
            if (!alreadyIn) galleryImages.push({ src: img.src, alt: img.alt });
        });
        var galleryIndex = 0;

        function showGalleryImage(index) {
            galleryIndex = ((index % galleryImages.length) + galleryImages.length) % galleryImages.length;
            galleryModalImg.src = galleryImages[galleryIndex].src;
            galleryModalImg.alt = galleryImages[galleryIndex].alt;
        }

        function openGalleryModal(index) {
            showGalleryImage(index);
            galleryModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeGalleryModal() {
            galleryModal.classList.remove('active');
            document.body.style.overflow = '';
        }

        galleryItems.forEach(function(item) {
            item.addEventListener('click', function() {
                var img = item.querySelector('img');
                var index = galleryImages.findIndex(function(g) { return g.src === img.src; });
                openGalleryModal(index < 0 ? 0 : index);
            });
        });

        if (galleryModalClose) galleryModalClose.addEventListener('click', closeGalleryModal);
        if (galleryModalOverlay) galleryModalOverlay.addEventListener('click', closeGalleryModal);
        if (galleryModalPrev) galleryModalPrev.addEventListener('click', function() { showGalleryImage(galleryIndex - 1); });
        if (galleryModalNext) galleryModalNext.addEventListener('click', function() { showGalleryImage(galleryIndex + 1); });

        document.addEventListener('keydown', function(e) {
            if (!galleryModal.classList.contains('active')) return;
            if (e.key === 'Escape') closeGalleryModal();
            if (e.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1);
            if (e.key === 'ArrowRight') showGalleryImage(galleryIndex + 1);
        });
    }

    // ==================== GALERIE DÉFILANTE - ORDRE ALÉATOIRE (ALTERNÉ PORTRAIT/PAYSAGE) ====================
    const autoGalleryTrack = document.querySelector('.auto-gallery-track');
    if (autoGalleryTrack) {
        const autoGalleryFirstSet = autoGalleryTrack.querySelector('.auto-gallery-set');
        const autoGalleryAllItems = Array.prototype.slice.call(autoGalleryFirstSet.querySelectorAll('img')).map(function(img) {
            return { src: img.getAttribute('src'), alt: img.getAttribute('alt'), orientation: img.getAttribute('data-orientation'), credit: img.getAttribute('data-credit') };
        });

        function shuffle(arr) {
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = arr[i];
                arr[i] = arr[j];
                arr[j] = tmp;
            }
            return arr;
        }

        const portraits = shuffle(autoGalleryAllItems.filter(function(item) { return item.orientation === 'portrait'; }));
        const landscapes = shuffle(autoGalleryAllItems.filter(function(item) { return item.orientation === 'landscape'; }));

        const autoGalleryItems = [];
        const maxLen = Math.max(portraits.length, landscapes.length);
        for (let i = 0; i < maxLen; i++) {
            if (portraits[i]) autoGalleryItems.push(portraits[i]);
            if (landscapes[i]) autoGalleryItems.push(landscapes[i]);
        }

        function buildAutoGallerySet(hidden) {
            const set = document.createElement('div');
            set.className = 'auto-gallery-set';
            if (hidden) set.setAttribute('aria-hidden', 'true');
            autoGalleryItems.forEach(function(item) {
                const wrap = document.createElement('div');
                wrap.className = 'auto-gallery-item';

                const img = document.createElement('img');
                img.src = item.src;
                img.alt = hidden ? '' : item.alt;
                img.loading = 'lazy';
                wrap.appendChild(img);

                if (item.credit) {
                    const credit = document.createElement('span');
                    credit.className = 'photo-credit';
                    credit.textContent = 'Crédit photo : ' + item.credit;
                    wrap.appendChild(credit);
                }

                set.appendChild(wrap);
            });
            return set;
        }

        autoGalleryTrack.innerHTML = '';
        autoGalleryTrack.appendChild(buildAutoGallerySet(false));
        autoGalleryTrack.appendChild(buildAutoGallerySet(true));
    }
});
