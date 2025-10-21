
function websiteAnimationObserve() {
    const sections = document.querySelectorAll(".animate")

    const observer = new IntersectionObserver(function (entries, observer) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Animate .profile content if it exists
                const profile = entry.target.querySelector(".profile");
                if (profile) {
                    const target = profile.querySelector("h3"); // adjust to match your structure
                    if (target) {
                        gsap.fromTo(target,
                            { yPercent: 3, opacity: 0 },
                            { yPercent: 0, opacity: 1, duration: 1.5, stagger: 0.1 }
                        );
                    }
                }

                // Animate the section itself
                gsap.fromTo(entry.target,
                    { yPercent: 2, opacity: 0 },
                    {
                        yPercent: 0, opacity: 1, duration: 1, ease: "power2.out",
                        // onComplete: () => observer.unobserve(entry.target)
                    }
                );
            }

        })

    }, {
        root: null,
        threshold: 0.1
    })
    sections.forEach((section) => observer.observe(section))

    return observer
}


websiteAnimationObserve()

window.addEventListener("resize", websiteAnimationObserve)