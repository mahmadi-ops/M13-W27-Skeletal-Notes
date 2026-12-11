var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "frontmatter-3",
  "level": "1",
  "url": "frontmatter-3.html",
  "type": "Preface",
  "number": "",
  "title": "Preface",
  "body": " Preface  These are skeletal notes. Every section carries the definitions, the statements of the theorems, and the outline of each example and each proof but the details are left blank, and we fill them in together in class. What you are holding is the scaffolding of the course; the mathematics gets written into it as we do it.  So bring them with you. Before each class, print the section we are about to cover, or download it and annotate it on a tablet the PDF button in the navigation bar gives you the whole book as one file to print from. Then complete the blanks in class as we work through the material. A page you filled in yourself is worth more later than any set of notes handed to you finished.  Everything for this course lives here: the notes themselves, the assignments, the review problems for each exam, and the solutions. Each item is added as we reach it, so check back regularly rather than assuming a page is final. Solutions to an assignment are posted only after its due date has passed; the review sets are posted the same way.  The problems are all gathered in the chapter Assignments, Review Problems, and Exams. There are ten assignments, which are graded, and four sets of review problems, which are not the review sets collect everything the assignments left over, and they are fair game on an exam. Assignments are due at 11:59 PM on the day shown below.     Assignments  Due day, at 11:59 PM    1, 2, 4, 5, 7, 8, 10  Friday    3, 6, 9  Wednesday (exam weeks 3, 6, and 9)     You hand your work in through Gradescope, not through this site. The steps how to upload a scan or a photo of your written solutions, and how to tell Gradescope which page holds which problem are under Submitting Your Assignments in Gradescope in the course syllabus. Read them once before the first assignment is due; a submission with the pages mismatched is the most common way points get lost for reasons that have nothing to do with the mathematics.  One more thing worth knowing before you start: each of the ten assignment pages carries a Socratic AI tutor that will coach you when you are stuck, without ever giving an answer away. How it works, what it will and will not do, and what to keep out of the chat are all set out under Using the AI Tutor, below the list of contents of that chapter.  "
},
{
  "id": "frontmatter-3-2",
  "level": "2",
  "url": "frontmatter-3.html#frontmatter-3-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "skeletal "
},
{
  "id": "sec-skel-hyp-definitions",
  "level": "1",
  "url": "sec-skel-hyp-definitions.html",
  "type": "Section",
  "number": "1.1",
  "title": "Definitions and Derivatives",
  "body": " Definitions and Derivatives  The hyperbolic cosine is defined as   and the hyperbolic sine is defined as   Find the derivatives and by differentiating the two definitions.     Blank workspace for a handwritten derivation.    "
},
{
  "id": "sec-skel-hyp-definitions-2",
  "level": "2",
  "url": "sec-skel-hyp-definitions.html#sec-skel-hyp-definitions-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic cosine "
},
{
  "id": "sec-skel-hyp-definitions-3",
  "level": "2",
  "url": "sec-skel-hyp-definitions.html#sec-skel-hyp-definitions-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic sine "
},
{
  "id": "sec-skel-hyp-graphs",
  "level": "1",
  "url": "sec-skel-hyp-graphs.html",
  "type": "Section",
  "number": "1.2",
  "title": "Graph, Domain, and Range of <span class=\"process-math\">\\(\\cosh x\\)<\/span> and <span class=\"process-math\">\\(\\sinh x\\)<\/span>",
  "body": " Graph, Domain, and Range of and  Since and are built from the two exponentials and , their graphs are easiest to understand by sketching those exponentials first. See and .   The graph of . The curve is squeezed between the two exponentials and , approaching the first as and the second as .     s(t) = (t, (exp(t) - exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, -exp(-t)\/2)        y=\\sinh x    y=\\frac12 e^{x}    y=-\\frac12 e^{-x}               From the graph, read off the domain, the range, and the symmetry of .     Blank box with rows labelled Domain, Range, and Symmetry, for observations about hyperbolic sine.    The graph suggests that hugs when is large and positive, and hugs when is large and negative. Confirm this observation.     Blank workspace for confirming the limiting behaviour of hyperbolic sine by hand.     The graph of . The curve is the sum of the two exponentials and , so it lies above both and has its minimum value at .     c(t) = (t, (exp(t) + exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, exp(-t)\/2)         y=\\cosh x    y=\\frac12 e^{x}    y=\\frac12 e^{-x}    1                From the graph, read off the domain, the range, and the symmetry of .     Blank box with rows labelled Domain, Range, and Symmetry, for observations about hyperbolic cosine.    The graph suggests that hugs when is large and positive, and hugs when is large and negative, while never dropping below . Confirm these observations.     Blank workspace for confirming the limiting behaviour of hyperbolic cosine by hand.    "
},
{
  "id": "fig-skel-hyp-sinh-graph",
  "level": "2",
  "url": "sec-skel-hyp-graphs.html#fig-skel-hyp-sinh-graph",
  "type": "Figure",
  "number": "1.2.1",
  "title": "",
  "body": " The graph of . The curve is squeezed between the two exponentials and , approaching the first as and the second as .     s(t) = (t, (exp(t) - exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, -exp(-t)\/2)        y=\\sinh x    y=\\frac12 e^{x}    y=-\\frac12 e^{-x}              "
},
{
  "id": "fig-skel-hyp-cosh-graph",
  "level": "2",
  "url": "sec-skel-hyp-graphs.html#fig-skel-hyp-cosh-graph",
  "type": "Figure",
  "number": "1.2.2",
  "title": "",
  "body": " The graph of . The curve is the sum of the two exponentials and , so it lies above both and has its minimum value at .     c(t) = (t, (exp(t) + exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, exp(-t)\/2)         y=\\cosh x    y=\\frac12 e^{x}    y=\\frac12 e^{-x}    1               "
},
{
  "id": "sec-skel-hyp-identities",
  "level": "1",
  "url": "sec-skel-hyp-identities.html",
  "type": "Section",
  "number": "1.3",
  "title": "Identities and Other Hyperbolic Functions",
  "body": " Identities and Other Hyperbolic Functions  A similar identity to the trigonometric identity holds for the hyperbolic functions:   As you already know, any point on the circumference of the unit circle can be described in terms of sine and cosine of an angle , i.e. and , which results in the trigonometric identity . Mark this on the circle in .   The unit circle . Mark a point on it, and draw the right triangle with legs and and hypotenuse .     circ(t) = (cos(t), sin(t))               Similarly, any point on the right branch of the hyperbola can be represented as and , where . This follows directly from identity , i.e. . Mark this on the hyperbola in .   The hyperbola . Mark a point on the right branch, and draw the segments from the origin to and to the vertex.     hr(t) = ((exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)  hl(t) = (-(exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)                  Parametrizing the Left Branch   Both branches of appear in , but the parametrization traces only the right one, since for every . How would you parametrize the left branch, where ?   Your answer and reasoning.      Blank workspace for a handwritten answer.      The identity is unaffected if you change the sign of the first coordinate.     True or False   The parametrization , , , also traces the left branch of .   True or false? Your answer and reasoning.      Blank workspace for a handwritten answer.      As you might have guessed, the rest of the hyperbolic functions are defined as follows.   "
},
{
  "id": "fig-skel-hyp-circle-grid",
  "level": "2",
  "url": "sec-skel-hyp-identities.html#fig-skel-hyp-circle-grid",
  "type": "Figure",
  "number": "1.3.1",
  "title": "",
  "body": " The unit circle . Mark a point on it, and draw the right triangle with legs and and hypotenuse .     circ(t) = (cos(t), sin(t))              "
},
{
  "id": "fig-skel-hyp-hyperbola-grid",
  "level": "2",
  "url": "sec-skel-hyp-identities.html#fig-skel-hyp-hyperbola-grid",
  "type": "Figure",
  "number": "1.3.2",
  "title": "",
  "body": " The hyperbola . Mark a point on the right branch, and draw the segments from the origin to and to the vertex.     hr(t) = ((exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)  hl(t) = (-(exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)                "
},
{
  "id": "skel-checkpoint-hyp-left-branch",
  "level": "2",
  "url": "sec-skel-hyp-identities.html#skel-checkpoint-hyp-left-branch",
  "type": "Checkpoint",
  "number": "1.3.3",
  "title": "Parametrizing the Left Branch.",
  "body": " Parametrizing the Left Branch   Both branches of appear in , but the parametrization traces only the right one, since for every . How would you parametrize the left branch, where ?   Your answer and reasoning.      Blank workspace for a handwritten answer.      The identity is unaffected if you change the sign of the first coordinate.   "
},
{
  "id": "skel-checkpoint-hyp-left-branch-downward",
  "level": "2",
  "url": "sec-skel-hyp-identities.html#skel-checkpoint-hyp-left-branch-downward",
  "type": "Checkpoint",
  "number": "1.3.4",
  "title": "True or False.",
  "body": " True or False   The parametrization , , , also traces the left branch of .   True or false? Your answer and reasoning.      Blank workspace for a handwritten answer.     "
},
{
  "id": "sec-skel-hyp-identity-list",
  "level": "1",
  "url": "sec-skel-hyp-identity-list.html",
  "type": "Section",
  "number": "1.4",
  "title": "Hyperbolic Identities",
  "body": " Hyperbolic Identities  Below are some identities that you may find useful in some problems, however, you are not expected to memorize them. We will prove some of them as an exercise later. Each hyperbolic identity is listed next to the trigonometric identity it resembles.   Hyperbolic identities and their trigonometric counterparts.    Hyperbolic  Trigonometric                             Notice the pattern: each hyperbolic identity is its trigonometric counterpart with the sign changed wherever two sines (or two tangents) are multiplied together.   Computing   Show that the inverse hyperbolic cosine can be written in terms of the natural logarithm as    Solution. (Restrict to so that it is one-to-one, set , and solve for .)     Blank workspace for a handwritten solution.       An integral via a hyperbolic substitution   Use hyperbolic functions to calculate the integral  Hint: Similar to , we have .   Solution.      Blank workspace for a handwritten solution.      "
},
{
  "id": "skel-table-hyp-trig-identities",
  "level": "2",
  "url": "sec-skel-hyp-identity-list.html#skel-table-hyp-trig-identities",
  "type": "Table",
  "number": "1.4.1",
  "title": "Hyperbolic identities and their trigonometric counterparts.",
  "body": " Hyperbolic identities and their trigonometric counterparts.    Hyperbolic  Trigonometric                            "
},
{
  "id": "example-skel-hyp-arccosh",
  "level": "2",
  "url": "sec-skel-hyp-identity-list.html#example-skel-hyp-arccosh",
  "type": "Example",
  "number": "1.4.2",
  "title": "Computing <span class=\"process-math\">\\(\\cosh^{-1}(x)\\)<\/span>.",
  "body": " Computing   Show that the inverse hyperbolic cosine can be written in terms of the natural logarithm as    Solution. (Restrict to so that it is one-to-one, set , and solve for .)     Blank workspace for a handwritten solution.     "
},
{
  "id": "example-skel-hyp-integral",
  "level": "2",
  "url": "sec-skel-hyp-identity-list.html#example-skel-hyp-integral",
  "type": "Example",
  "number": "1.4.3",
  "title": "An integral via a hyperbolic substitution.",
  "body": " An integral via a hyperbolic substitution   Use hyperbolic functions to calculate the integral  Hint: Similar to , we have .   Solution.      Blank workspace for a handwritten solution.     "
},
{
  "id": "subsec-skel-hyp-catenary",
  "level": "1",
  "url": "subsec-skel-hyp-catenary.html",
  "type": "Subsection",
  "number": "1.5.1",
  "title": "*Hanging Cables and the Catenary",
  "body": " *Hanging Cables and the Catenary   Starred section. This one is for the interested reader. It will not be examined.  If a heavy flexible cable (such as a telephone line, a power line, or a chain) hangs freely from two supports, it settles into a curve called a catenary . Contrary to a common guess, this curve is not a parabola; it is the graph of a hyperbolic cosine, where is measured horizontally from the lowest point of the cable, so that the -axis is the axis of symmetry and the lowest point sits at height . Sliding the curve up or down, as in , only changes where we draw the -axis.  The shape comes out of a balance of forces. Look at the piece of cable running from the lowest point to a point where the cable makes an angle with the horizontal, and let be the arc length of that piece. Three forces act on it: the tension at the lowest point, which is horizontal; the tension along the cable at the other end; and the weight of the piece, where is the mass per unit length; see . Balancing the horizontal and the vertical components gives    The three forces on the piece of cable of arc length running from the lowest point of the cable to a point where the cable makes an angle with the horizontal. The lowest point sits at height , and the supports are a distance apart. (After Fig. 1 of Behroozi, cited below.)     c(x) = (exp(x) + exp(-x))\/2  P = (1.1, 1.6685)        \\theta   T  \\lambda g s  T_0     a   s    b                 The quantity has units of length, and dividing the second equation by the first eliminates and leaves . Since the cable makes the angle with the horizontal, is its slope, so Now use the arc length element and separate the variables: where the constant of integration vanishes because at .  Solving for gives , and therefore One last integration, together with , produces the catenary equation .  Two things are worth noticing. First, is a pure scale factor: written as , the equation shows that every catenary is a scaled copy of the single curve , in exactly the same way that every circle is a scaled copy of the unit circle; shows four of them. Second, is fixed by the cable itself. If the cable has half-length and its two supports are a distance apart, then putting at in gives which determines (numerically) from the two lengths. Since , a cable pulled tight has a large and hangs almost flat, while a slack one has a small and sags sharply.   The catenaries for . Each curve meets the -axis at its own value of , and all four are scaled copies of the single curve . (After Fig. 2 of Behroozi, cited below.)     ca(x) = 0.5*(exp(x\/0.5) + exp(-x\/0.5))\/2  cb(x) = (exp(x) + exp(-x))\/2  cc(x) = 2*(exp(x\/2) + exp(-x\/2))\/2  cd(x) = 4*(exp(x\/4) + exp(-x\/4))\/2             a=0.5    a=1    a=2    a=4                A worked example of a hanging cable, in which we find the slope of the cable and the angle at which it meets its pole, appears in .  The derivation above follows F. Behroozi, In Praise of the Catenary , The Physics Teacher  56 , 214 217 (2018), which also discusses the sense in which all catenaries are similar to one another and suggests simple classroom demonstrations.  "
},
{
  "id": "subsec-skel-hyp-catenary-3",
  "level": "2",
  "url": "subsec-skel-hyp-catenary.html#subsec-skel-hyp-catenary-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "catenary "
},
{
  "id": "fig-skel-hyp-catenary-forces",
  "level": "2",
  "url": "subsec-skel-hyp-catenary.html#fig-skel-hyp-catenary-forces",
  "type": "Figure",
  "number": "1.5.1",
  "title": "",
  "body": " The three forces on the piece of cable of arc length running from the lowest point of the cable to a point where the cable makes an angle with the horizontal. The lowest point sits at height , and the supports are a distance apart. (After Fig. 1 of Behroozi, cited below.)     c(x) = (exp(x) + exp(-x))\/2  P = (1.1, 1.6685)        \\theta   T  \\lambda g s  T_0     a   s    b                "
},
{
  "id": "fig-skel-hyp-catenary-family",
  "level": "2",
  "url": "subsec-skel-hyp-catenary.html#fig-skel-hyp-catenary-family",
  "type": "Figure",
  "number": "1.5.2",
  "title": "",
  "body": " The catenaries for . Each curve meets the -axis at its own value of , and all four are scaled copies of the single curve . (After Fig. 2 of Behroozi, cited below.)     ca(x) = 0.5*(exp(x\/0.5) + exp(-x\/0.5))\/2  cb(x) = (exp(x) + exp(-x))\/2  cc(x) = 2*(exp(x\/2) + exp(-x\/2))\/2  cd(x) = 4*(exp(x\/4) + exp(-x\/4))\/2             a=0.5    a=1    a=2    a=4               "
},
{
  "id": "subsec-skel-hyp-catenary-11",
  "level": "2",
  "url": "subsec-skel-hyp-catenary.html#subsec-skel-hyp-catenary-11",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "56 "
},
{
  "id": "subsec-skel-hyp-celestial",
  "level": "1",
  "url": "subsec-skel-hyp-celestial.html",
  "type": "Subsection",
  "number": "1.5.2",
  "title": "Celestial Mechanics",
  "body": " Celestial Mechanics  If a comet has enough speed, it can escape the gravitational pull of the sun, in which case one possible trajectory is a hyperbolic trajectory. The comet 2I\/Borisov , discovered in 2019, is the first comet known to have come from outside our solar system. It was moving too fast for the sun to capture it, so its path is a hyperbola rather than an ellipse: it swung around the sun once and is now on its way back out. See .   The interstellar comet 2I\/Borisov, photographed by the Hubble Space Telescope in 2019. Because its speed exceeds the escape speed of the sun, its trajectory is a hyperbola and it passes through the solar system only once. (Image: NASA, ESA and D. Jewitt (UCLA).)   A fuzzy blue comet with a bright core and a broad tail sweeping to the upper right, against a black background.    "
},
{
  "id": "fig-skel-hyp-comet-borisov",
  "level": "2",
  "url": "subsec-skel-hyp-celestial.html#fig-skel-hyp-comet-borisov",
  "type": "Figure",
  "number": "1.5.3",
  "title": "",
  "body": " The interstellar comet 2I\/Borisov, photographed by the Hubble Space Telescope in 2019. Because its speed exceeds the escape speed of the sun, its trajectory is a hyperbola and it passes through the solar system only once. (Image: NASA, ESA and D. Jewitt (UCLA).)   A fuzzy blue comet with a bright core and a broad tail sweeping to the upper right, against a black background.   "
},
{
  "id": "subsec-skel-hyp-gateway-arch",
  "level": "1",
  "url": "subsec-skel-hyp-gateway-arch.html",
  "type": "Subsection",
  "number": "1.5.3",
  "title": "The Gateway Arch",
  "body": " The Gateway Arch   The Gateway Arch in St. Louis, Missouri (designed in 1963 and completed in 1965) is a catenary turned upside down: flipping the curve converts the tension carried by a hanging chain into pure compression, which is what masonry and steel carry best. The geometric form of the gateway was set by Hannskari Bandel (structural engineer) and was expressed in the blueprints by the equation where , , and are constants. The arch is slightly flattened compared with a uniform hanging chain, because it is thicker at the base than at the top. It stands 630 feet tall and 630 feet wide at the base; the National Park Service describes its construction and its geometry at Gateway Arch National Park . See .   The Gateway Arch in St. Louis, Missouri. Its centerline follows the curve , an upside-down catenary. (Photograph by John Margolies, 1988; John Margolies Roadside America photograph archive, Library of Congress, Prints and Photographs Division.)   The stainless steel Gateway Arch rising from a line of trees against a clear blue sky, curving up to a rounded peak and back down.    "
},
{
  "id": "subsec-skel-hyp-gateway-arch-2",
  "level": "2",
  "url": "subsec-skel-hyp-gateway-arch.html#subsec-skel-hyp-gateway-arch-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "The Gateway Arch in St. Louis, Missouri "
},
{
  "id": "fig-skel-hyp-gateway-arch",
  "level": "2",
  "url": "subsec-skel-hyp-gateway-arch.html#fig-skel-hyp-gateway-arch",
  "type": "Figure",
  "number": "1.5.4",
  "title": "",
  "body": " The Gateway Arch in St. Louis, Missouri. Its centerline follows the curve , an upside-down catenary. (Photograph by John Margolies, 1988; John Margolies Roadside America photograph archive, Library of Congress, Prints and Photographs Division.)   The stainless steel Gateway Arch rising from a line of trees against a clear blue sky, curving up to a rounded peak and back down.   "
},
{
  "id": "sec-skel-hyp-more-examples",
  "level": "1",
  "url": "sec-skel-hyp-more-examples.html",
  "type": "Section",
  "number": "1.6",
  "title": "Further Examples",
  "body": " Further Examples   A hanging telephone line   A telephone line hangs between two poles m apart in the shape of the catenary , where and are measured in meters.   Find the slope of this curve where it meets the right pole.    Find the angle between the line and the pole.      Solution. (A sketch of the line between the poles at and may help.)     Blank workspace for a handwritten solution and sketch.       Rewriting   Consider the function .   Express as a fraction of two polynomials.    Calculate .      Solution.      Blank workspace for a handwritten solution.       A double-angle identity   Prove that .   Proof (start from the definitions).      Blank workspace for a handwritten proof.       Solving a hyperbolic equation   Consider the equation and solve for .   Solution.      Blank workspace for a handwritten solution.      "
},
{
  "id": "example-skel-hyp-catenary",
  "level": "2",
  "url": "sec-skel-hyp-more-examples.html#example-skel-hyp-catenary",
  "type": "Example",
  "number": "1.6.1",
  "title": "A hanging telephone line.",
  "body": " A hanging telephone line   A telephone line hangs between two poles m apart in the shape of the catenary , where and are measured in meters.   Find the slope of this curve where it meets the right pole.    Find the angle between the line and the pole.      Solution. (A sketch of the line between the poles at and may help.)     Blank workspace for a handwritten solution and sketch.     "
},
{
  "id": "example-skel-hyp-sinh-ln",
  "level": "2",
  "url": "sec-skel-hyp-more-examples.html#example-skel-hyp-sinh-ln",
  "type": "Example",
  "number": "1.6.2",
  "title": "Rewriting <span class=\"process-math\">\\(\\sinh(\\ln(x))\\)<\/span>.",
  "body": " Rewriting   Consider the function .   Express as a fraction of two polynomials.    Calculate .      Solution.      Blank workspace for a handwritten solution.     "
},
{
  "id": "example-skel-hyp-double-angle",
  "level": "2",
  "url": "sec-skel-hyp-more-examples.html#example-skel-hyp-double-angle",
  "type": "Example",
  "number": "1.6.3",
  "title": "A double-angle identity.",
  "body": " A double-angle identity   Prove that .   Proof (start from the definitions).      Blank workspace for a handwritten proof.     "
},
{
  "id": "example-skel-hyp-equation",
  "level": "2",
  "url": "sec-skel-hyp-more-examples.html#example-skel-hyp-equation",
  "type": "Example",
  "number": "1.6.4",
  "title": "Solving a hyperbolic equation.",
  "body": " Solving a hyperbolic equation   Consider the equation and solve for .   Solution.      Blank workspace for a handwritten solution.     "
},
{
  "id": "subsec-skel-series-definitions",
  "level": "1",
  "url": "subsec-skel-series-definitions.html",
  "type": "Subsection",
  "number": "2.1.1",
  "title": "Definitions",
  "body": " Definitions   Sequence   A sequence is a list of numbers, . An infinite sequence of numbers is a function whose domain is the set of positive integers.     A Sequence of Halves   The numbers form an infinite sequence; its th term is .     Infinite Series   The sum of the numbers in an infinite sequence , i.e. , is called an infinite series . Here is the th term of the series.     An Infinite Series with a Finite Sum   Infinite sequences can have finite sums. Consider the sum of the sequence from , i.e. .  It is most convenient to evaluate the result of this sum geometrically. Draw a square of side one in the space below. Shade half of it, then half of what is left, then half of what is left after that, and keep going. Label the pieces , , , . What is the total shaded area, and therefore what is the sum?     Blank space in which to draw a unit square subdivided into rectangles of area one half, one fourth, one eighth, one sixteenth, and so on.      "
},
{
  "id": "def-skel-sequence",
  "level": "2",
  "url": "subsec-skel-series-definitions.html#def-skel-sequence",
  "type": "Definition",
  "number": "2.1.1",
  "title": "Sequence.",
  "body": " Sequence   A sequence is a list of numbers, . An infinite sequence of numbers is a function whose domain is the set of positive integers.   "
},
{
  "id": "example-skel-series-halving-sequence",
  "level": "2",
  "url": "subsec-skel-series-definitions.html#example-skel-series-halving-sequence",
  "type": "Example",
  "number": "2.1.2",
  "title": "A Sequence of Halves.",
  "body": " A Sequence of Halves   The numbers form an infinite sequence; its th term is .   "
},
{
  "id": "def-skel-infinite-series",
  "level": "2",
  "url": "subsec-skel-series-definitions.html#def-skel-infinite-series",
  "type": "Definition",
  "number": "2.1.3",
  "title": "Infinite Series.",
  "body": " Infinite Series   The sum of the numbers in an infinite sequence , i.e. , is called an infinite series . Here is the th term of the series.   "
},
{
  "id": "example-skel-series-halving-series",
  "level": "2",
  "url": "subsec-skel-series-definitions.html#example-skel-series-halving-series",
  "type": "Example",
  "number": "2.1.4",
  "title": "An Infinite Series with a Finite Sum.",
  "body": " An Infinite Series with a Finite Sum   Infinite sequences can have finite sums. Consider the sum of the sequence from , i.e. .  It is most convenient to evaluate the result of this sum geometrically. Draw a square of side one in the space below. Shade half of it, then half of what is left, then half of what is left after that, and keep going. Label the pieces , , , . What is the total shaded area, and therefore what is the sum?     Blank space in which to draw a unit square subdivided into rectangles of area one half, one fourth, one eighth, one sixteenth, and so on.     "
},
{
  "id": "subsec-skel-series-partial-sums",
  "level": "1",
  "url": "subsec-skel-series-partial-sums.html",
  "type": "Subsection",
  "number": "2.1.2",
  "title": "Partial Sums",
  "body": " Partial Sums  Consider again the infinite sequence . Let us denote the sum of the first terms in this sequence by , which are known as partial sums . Can we find a pattern in the sequence of partial sums?  Write out , , and , each one both as a fraction and in the form . Then guess a closed formula for .     Blank box with rows labelled s sub 1, s sub 2, s sub 3, and s sub n, for computing the partial sums by hand.    Now use your formula for to compute the infinite series, by taking the limit of the partial sum as . Compare the answer with the one you found geometrically from the square.     Blank workspace for taking the limit of the partial sums by hand.    In the example above, the sequence of partial sums converged to a number. In general, if the sequence of the partial sums converges to a number, we say that the series converges , otherwise we say that the series diverges .  "
},
{
  "id": "subsec-skel-series-partial-sums-2",
  "level": "2",
  "url": "subsec-skel-series-partial-sums.html#subsec-skel-series-partial-sums-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "partial sums "
},
{
  "id": "subsec-skel-series-partial-sums-7",
  "level": "2",
  "url": "subsec-skel-series-partial-sums.html#subsec-skel-series-partial-sums-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "converges diverges "
},
{
  "id": "subsec-skel-series-geometric",
  "level": "1",
  "url": "subsec-skel-series-geometric.html",
  "type": "Subsection",
  "number": "2.1.3",
  "title": "Geometric Series",
  "body": " Geometric Series  An important example of infinite series is the geometric series. The geometric series is of the form where are real numbers and . Note that we can re-write the series as .  Let us compute the partial sum for the geometric series, so that   Multiply by , subtract the result from , and solve for . Almost every term should cancel.     Blank box with rows labelled r times s sub n, s sub n minus r times s sub n, and s sub n, for deriving the partial sum of a geometric series.    Next, take the limit of your partial sum as . Treat the cases , , and separately, and in each case say what does.     Blank box with three rows labelled absolute value of r less than one, greater than one, and r equals one, for the three cases of the geometric series.     What Happens When ?   We have now handled , , and , but one case is still missing: . Write out the partial sums of the series for . Does the sequence of partial sums approach a single number as ? What does that tell you about the series?   Your answer and reasoning.      Blank workspace for a handwritten answer.      The partial sums do not grow without bound here, the way they do when . Look instead at whether they settle down to one value.    Putting all of the cases together, we can say that if , the geometric series is divergent.   Summary  The geometric series converges to if , i.e. and diverges if .   Next, as an application of the geometric series, we will go through the following example, which is from our textbook.   A bouncing ball   You drop a ball from meters above a flat surface. Each time the ball hits the surface after falling a distance , it rebounds a distance , where is positive but less than 1. Find the total distance the ball travels up and down.   Solution. (Use to write the total distance as an infinite series, then match it against . Watch the first drop: it is travelled only once.)     Blank workspace for a handwritten solution.       The ball falls a distance , then rises and falls a distance , then , and so on, so the total distance travelled is .     b0(t) = (0.55 + 0.55*t, 4.0*(1 - t^2))  b1(t) = (1.10 + 0.9*t, 2.4*(4*t*(1 - t)))  b2(t) = (2.00 + 0.7*t, 1.44*(4*t*(1 - t)))  b3(t) = (2.70 + 0.55*t, 0.864*(4*t*(1 - t)))  b4(t) = (3.25 + 0.42*t, 0.5184*(4*t*(1 - t)))               a    ar    ar^2    ar^3                "
},
{
  "id": "subsec-skel-series-geometric-2",
  "level": "2",
  "url": "subsec-skel-series-geometric.html#subsec-skel-series-geometric-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "geometric series "
},
{
  "id": "skel-checkpoint-series-geometric-r-negative-one",
  "level": "2",
  "url": "subsec-skel-series-geometric.html#skel-checkpoint-series-geometric-r-negative-one",
  "type": "Checkpoint",
  "number": "2.1.5",
  "title": "What Happens When <span class=\"process-math\">\\(r = -1\\text{?}\\)<\/span>",
  "body": " What Happens When ?   We have now handled , , and , but one case is still missing: . Write out the partial sums of the series for . Does the sequence of partial sums approach a single number as ? What does that tell you about the series?   Your answer and reasoning.      Blank workspace for a handwritten answer.      The partial sums do not grow without bound here, the way they do when . Look instead at whether they settle down to one value.   "
},
{
  "id": "example-skel-series-ball",
  "level": "2",
  "url": "subsec-skel-series-geometric.html#example-skel-series-ball",
  "type": "Example",
  "number": "2.1.6",
  "title": "A bouncing ball.",
  "body": " A bouncing ball   You drop a ball from meters above a flat surface. Each time the ball hits the surface after falling a distance , it rebounds a distance , where is positive but less than 1. Find the total distance the ball travels up and down.   Solution. (Use to write the total distance as an infinite series, then match it against . Watch the first drop: it is travelled only once.)     Blank workspace for a handwritten solution.     "
},
{
  "id": "fig-skel-series-ball",
  "level": "2",
  "url": "subsec-skel-series-geometric.html#fig-skel-series-ball",
  "type": "Figure",
  "number": "2.1.7",
  "title": "",
  "body": " The ball falls a distance , then rises and falls a distance , then , and so on, so the total distance travelled is .     b0(t) = (0.55 + 0.55*t, 4.0*(1 - t^2))  b1(t) = (1.10 + 0.9*t, 2.4*(4*t*(1 - t)))  b2(t) = (2.00 + 0.7*t, 1.44*(4*t*(1 - t)))  b3(t) = (2.70 + 0.55*t, 0.864*(4*t*(1 - t)))  b4(t) = (3.25 + 0.42*t, 0.5184*(4*t*(1 - t)))               a    ar    ar^2    ar^3               "
},
{
  "id": "subsec-skel-series-nth-term",
  "level": "1",
  "url": "subsec-skel-series-nth-term.html",
  "type": "Subsection",
  "number": "2.1.4",
  "title": "The <span class=\"process-math\">\\(n\\)<\/span>th Term Test",
  "body": " The th Term Test    If converges, then .     Important note: If , we cannot conclude that converges. See parts D and E in the example below. Also see .  The following test is a consequence of the above theorem.   The th Term Test  If does not exist or , then diverges.    Testing series for convergence   Determine whether the series is convergent or divergent. If it is convergent, find its sum.                              Solution.      Blank box divided into five rows labelled A through E, for testing each of the five series by hand.      "
},
{
  "id": "thm-skel-series-nth-term",
  "level": "2",
  "url": "subsec-skel-series-nth-term.html#thm-skel-series-nth-term",
  "type": "Theorem",
  "number": "2.1.8",
  "title": "",
  "body": "  If converges, then .   "
},
{
  "id": "subsec-skel-series-nth-term-3",
  "level": "2",
  "url": "subsec-skel-series-nth-term.html#subsec-skel-series-nth-term-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Important note: "
},
{
  "id": "example-skel-series-convergence",
  "level": "2",
  "url": "subsec-skel-series-nth-term.html#example-skel-series-convergence",
  "type": "Example",
  "number": "2.1.9",
  "title": "Testing series for convergence.",
  "body": " Testing series for convergence   Determine whether the series is convergent or divergent. If it is convergent, find its sum.                              Solution.      Blank box divided into five rows labelled A through E, for testing each of the five series by hand.     "
},
{
  "id": "subsec-skel-series-combining",
  "level": "1",
  "url": "subsec-skel-series-combining.html",
  "type": "Subsection",
  "number": "2.1.5",
  "title": "Combining Series",
  "body": " Combining Series    If and are convergent series, then    Sum Rule:       Difference Rule:       Constant Multiple Rule:  (Any number ).        Using the difference rule   Evaluate .   Solution. (You have already summed both of these series in this section: one in and the other in part D of .)     Blank workspace for a handwritten solution.       A telescoping series with logarithms   Evaluate , if it converges and if it diverges, show that it does.   Solution.      Blank workspace for a handwritten solution.      "
},
{
  "id": "thm-skel-series-combining",
  "level": "2",
  "url": "subsec-skel-series-combining.html#thm-skel-series-combining",
  "type": "Theorem",
  "number": "2.1.10",
  "title": "",
  "body": "  If and are convergent series, then    Sum Rule:       Difference Rule:       Constant Multiple Rule:  (Any number ).      "
},
{
  "id": "example-skel-series-difference",
  "level": "2",
  "url": "subsec-skel-series-combining.html#example-skel-series-difference",
  "type": "Example",
  "number": "2.1.11",
  "title": "Using the difference rule.",
  "body": " Using the difference rule   Evaluate .   Solution. (You have already summed both of these series in this section: one in and the other in part D of .)     Blank workspace for a handwritten solution.     "
},
{
  "id": "example-skel-series-telescoping-ln",
  "level": "2",
  "url": "subsec-skel-series-combining.html#example-skel-series-telescoping-ln",
  "type": "Example",
  "number": "2.1.12",
  "title": "A telescoping series with logarithms.",
  "body": " A telescoping series with logarithms   Evaluate , if it converges and if it diverges, show that it does.   Solution.      Blank workspace for a handwritten solution.     "
},
{
  "id": "subsec-skel-taylor-definitions",
  "level": "1",
  "url": "subsec-skel-taylor-definitions.html",
  "type": "Subsection",
  "number": "2.2.1",
  "title": "Definitions of Taylor Series, Maclaurin Series, and Taylor Polynomials",
  "body": " Definitions of Taylor Series, Maclaurin Series, and Taylor Polynomials  In this section we will answer the following question:    If all we know about a function is information at , i.e. , how can we approximate with a polynomial ?     These are skeletal notes: the definitions and problem statements are given, and blank boxes are left wherever a derivation or a solution belongs, so that you can fill them in by hand.   Throughout, let be a function with derivatives of all orders throughout some interval containing as an interior point.  Before stating the definitions, let us see where the coefficients of such a polynomial have to come from. Suppose the only things we know about are its readings at : the value , the slope , the second derivative , and so on. We look for a polynomial written in terms of , and we pin down the unknown coefficients by requiring to agree with at in as many derivatives as it has coefficients. Writing it in terms of rather than is what makes this manageable: every term after the first vanishes at .  Work out the first few coefficients. In each row, differentiate the polynomial as many times as it has coefficients, evaluate at , and match against .     Blank box in three rows, for finding the coefficients of the linear, quadratic, and cubic approximations.    Notice what should not have happened: and should come out the same every time. Each new condition is the first one in which the next coefficient appears, so it determines that coefficient and leaves the earlier ones untouched. That is why is the tangent line with a single new term added to it, rather than a fresh approximation built from scratch. The pattern in the denominators should now be visible:   One computation settles every coefficient at once. Differentiate exactly times and evaluate at . Say what happens to the terms of degree below , to those of degree above , and to the term itself; then impose and solve for .     Blank box in two rows, for the kth derivative of the polynomial at a and the resulting coefficient.    So there is nothing to choose. Once we ask a polynomial to match and its first derivatives at , its coefficients are determined, and they are the numbers . Reading as and as , the first coefficient fits the same formula. Letting grow without bound leads to the following definitions.   Taylor Series   The Taylor series generated by at is      Taylor Polynomial of Order   The Taylor polynomial of order generated by at is the polynomial      Maclaurin Series  The centre is common enough to have its own name. The Taylor series generated by at is known as the Maclaurin series generated by , which is     Approximating near   Write down the Taylor polynomials of orders , , and generated by at .   Solution. Every derivative of is again, so the coefficients of are easy. Check your answers against .     Blank box with rows labelled p sub 1 of x, p sub 2 of x, and p sub 3 of x, for the first three Taylor polynomials of e to the x.       The function together with the Taylor polynomials , , and at . Near each polynomial hugs the curve more closely than the one before it.     f(t) = (t, exp(t))  p1(t) = (t, 1 + t)  p2(t) = (t, 1 + t + t^2\/2)  p3(t) = (t, 1 + t + t^2\/2 + t^3\/6)         f(x)=e^{x}    p_1(x)    p_2(x)    p_3(x)                   The same idea, animated. Each new term of the Taylor polynomial is grown in one at a time, so you can watch peel away from the previous approximation and settle closer to .      puts all of this on one screen for . The centre slider is the of the definitions: left at it builds the Maclaurin polynomials, and moved anywhere else it rebuilds the same construction at a new point, where again touches the curve. The order slider is the of , and stepping it up adds exactly one term, . That term vanishes at , which is why raising the order changes the shape of the polynomial everywhere else but never moves it off the point .  The green band in the figure is worth watching on its own. It marks the interval on which stays within of , and it widens with every term: about for , about for , and wider than the picture by . So the Taylor polynomials do not merely improve at the centre; the region where they are usable grows. Whether that region eventually covers everything, and how large the error is at a given , are the questions of the next section.  "
},
{
  "id": "def-skel-taylor-series",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#def-skel-taylor-series",
  "type": "Definition",
  "number": "2.2.1",
  "title": "Taylor Series.",
  "body": " Taylor Series   The Taylor series generated by at is    "
},
{
  "id": "def-skel-taylor-polynomial",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#def-skel-taylor-polynomial",
  "type": "Definition",
  "number": "2.2.2",
  "title": "Taylor Polynomial of Order <span class=\"process-math\">\\(n\\)<\/span>.",
  "body": " Taylor Polynomial of Order   The Taylor polynomial of order generated by at is the polynomial    "
},
{
  "id": "remark-skel-maclaurin-series",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#remark-skel-maclaurin-series",
  "type": "Remark",
  "number": "2.2.3",
  "title": "Maclaurin Series.",
  "body": " Maclaurin Series  The centre is common enough to have its own name. The Taylor series generated by at is known as the Maclaurin series generated by , which is   "
},
{
  "id": "example-skel-taylor-exp",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#example-skel-taylor-exp",
  "type": "Example",
  "number": "2.2.4",
  "title": "Approximating <span class=\"process-math\">\\(e^x\\)<\/span> near <span class=\"process-math\">\\(x = 0\\)<\/span>.",
  "body": " Approximating near   Write down the Taylor polynomials of orders , , and generated by at .   Solution. Every derivative of is again, so the coefficients of are easy. Check your answers against .     Blank box with rows labelled p sub 1 of x, p sub 2 of x, and p sub 3 of x, for the first three Taylor polynomials of e to the x.     "
},
{
  "id": "fig-skel-taylor-exp",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#fig-skel-taylor-exp",
  "type": "Figure",
  "number": "2.2.5",
  "title": "",
  "body": " The function together with the Taylor polynomials , , and at . Near each polynomial hugs the curve more closely than the one before it.     f(t) = (t, exp(t))  p1(t) = (t, 1 + t)  p2(t) = (t, 1 + t + t^2\/2)  p3(t) = (t, 1 + t + t^2\/2 + t^3\/6)         f(x)=e^{x}    p_1(x)    p_2(x)    p_3(x)               "
},
{
  "id": "fig-skel-taylor-order-animation",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#fig-skel-taylor-order-animation",
  "type": "Figure",
  "number": "2.2.6",
  "title": "",
  "body": " The same idea, animated. Each new term of the Taylor polynomial is grown in one at a time, so you can watch peel away from the previous approximation and settle closer to .   "
},
{
  "id": "subsec-skel-taylor-more-examples",
  "level": "1",
  "url": "subsec-skel-taylor-more-examples.html",
  "type": "Subsection",
  "number": "2.2.2",
  "title": "More Examples",
  "body": " More Examples   The Maclaurin series of   Consider the function .   Find the Taylor series generated by at . Note that this is the same as the Maclaurin series generated by .    Calculate the first four Taylor polynomials .    Plot the original function and the Taylor polynomials obtained in part B to confirm that the higher order polynomials provide a better approximation.      A. Differentiate repeatedly, evaluate at , find the pattern, then use .     Blank box with rows labelled derivatives, at x equals zero, pattern, and series, for finding the Maclaurin series of sine.     B. Keep the first four non-zero polynomials.     Blank box with rows labelled p sub 1, p sub 3, p sub 5, and p sub 7, for the first four non-zero Taylor polynomials of sine.     C. Check your polynomials against .     The function together with the Taylor polynomials at , where , , , and .     f(t) = (t, sin(t))  p1(t) = (t, t)  p3(t) = (t, t - t^3\/6)  p5(t) = (t, t - t^3\/6 + t^5\/120)  p7(t) = (t, t - t^3\/6 + t^5\/120 - t^7\/5040)          f(x)=\\sin x    p_1(x)    p_3(x)    p_5(x)    p_7(x)                   Consider the function .   Compute the Maclaurin series generated by . Express the result in sigma notation.    Find the interval of convergence for this series.        Blank box divided into two rows labelled A and B, for the Maclaurin series and its interval of convergence.      Write as a geometric series first.      Compute the Taylor series of at .     Blank workspace for a handwritten solution.      Either differentiate repeatedly at , or write in terms of and reduce to a geometric series.     A list of Taylor series  The Maclaurin series below are derived or used throughout this book, and the first four are the ones on the formula sheet of the exams. Each of them is a Taylor series centered at , so each can be obtained from by computing derivatives, as we did for and . Most of the time, though, it is faster to start from one of these and substitute, differentiate, integrate, or multiply: that is how the series for , , , and are found in this book.   A list of Taylor series: the Maclaurin series derived or used in this book.    Series  Interval of convergence  Where in the book          The geometric series, .  Replacing by , , or gives the series of , , and ; see .           Derived in .  Convergence proved in .           Derived in .  Divided by in .           The derivative of the series of .  Used, with and in place of , in Assignments 2 and 3 and in Review Problems #1.           Derived in Sample Past Exam 1; it is the odd part of the series of .           The derivative of the series of ; it is the even part of the series of .           Its Taylor polynomials, for and , are the subject of problems in Assignment 3 and Review Problems #1.           Obtained by integrating the series of in .  Evaluated at to approximate in .      Two more series in this book come from the table by substitution, and both converge on : , used in to approximate an integral, and , used in to evaluate one exactly.   "
},
{
  "id": "example-skel-taylor-sin",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#example-skel-taylor-sin",
  "type": "Example",
  "number": "2.2.7",
  "title": "The Maclaurin series of <span class=\"process-math\">\\(\\sin(x)\\)<\/span>.",
  "body": " The Maclaurin series of   Consider the function .   Find the Taylor series generated by at . Note that this is the same as the Maclaurin series generated by .    Calculate the first four Taylor polynomials .    Plot the original function and the Taylor polynomials obtained in part B to confirm that the higher order polynomials provide a better approximation.      A. Differentiate repeatedly, evaluate at , find the pattern, then use .     Blank box with rows labelled derivatives, at x equals zero, pattern, and series, for finding the Maclaurin series of sine.     B. Keep the first four non-zero polynomials.     Blank box with rows labelled p sub 1, p sub 3, p sub 5, and p sub 7, for the first four non-zero Taylor polynomials of sine.     C. Check your polynomials against .   "
},
{
  "id": "fig-skel-taylor-sin",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#fig-skel-taylor-sin",
  "type": "Figure",
  "number": "2.2.8",
  "title": "",
  "body": " The function together with the Taylor polynomials at , where , , , and .     f(t) = (t, sin(t))  p1(t) = (t, t)  p3(t) = (t, t - t^3\/6)  p5(t) = (t, t - t^3\/6 + t^5\/120)  p7(t) = (t, t - t^3\/6 + t^5\/120 - t^7\/5040)          f(x)=\\sin x    p_1(x)    p_3(x)    p_5(x)    p_7(x)                "
},
{
  "id": "exercise-skel-taylor-geometric",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#exercise-skel-taylor-geometric",
  "type": "Checkpoint",
  "number": "2.2.9",
  "title": "",
  "body": "  Consider the function .   Compute the Maclaurin series generated by . Express the result in sigma notation.    Find the interval of convergence for this series.        Blank box divided into two rows labelled A and B, for the Maclaurin series and its interval of convergence.      Write as a geometric series first.   "
},
{
  "id": "exercise-skel-taylor-shifted",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#exercise-skel-taylor-shifted",
  "type": "Checkpoint",
  "number": "2.2.10",
  "title": "",
  "body": "  Compute the Taylor series of at .     Blank workspace for a handwritten solution.      Either differentiate repeatedly at , or write in terms of and reduce to a geometric series.   "
},
{
  "id": "skel-table-taylor-series-list",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#skel-table-taylor-series-list",
  "type": "Table",
  "number": "2.2.11",
  "title": "A list of Taylor series: the Maclaurin series derived or used in this book.",
  "body": " A list of Taylor series: the Maclaurin series derived or used in this book.    Series  Interval of convergence  Where in the book          The geometric series, .  Replacing by , , or gives the series of , , and ; see .           Derived in .  Convergence proved in .           Derived in .  Divided by in .           The derivative of the series of .  Used, with and in place of , in Assignments 2 and 3 and in Review Problems #1.           Derived in Sample Past Exam 1; it is the odd part of the series of .           The derivative of the series of ; it is the even part of the series of .           Its Taylor polynomials, for and , are the subject of problems in Assignment 3 and Review Problems #1.           Obtained by integrating the series of in .  Evaluated at to approximate in .     "
},
{
  "id": "subsec-skel-taylor-formula",
  "level": "1",
  "url": "subsec-skel-taylor-formula.html",
  "type": "Subsection",
  "number": "2.3.1",
  "title": "Taylor’s Formula and The Remainder Estimation Theorem",
  "body": " Taylor's Formula and The Remainder Estimation Theorem   Taylor's Formula   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where and      Taylor's Formula: . The Taylor polynomial agrees with at ; away from , the vertical gap between them is the remainder .     a = 1  f(x) = 0.9 + 0.55*sin(1.15*(x - 0.4)) + 0.09*x  pn(x) = f(a) + 0.5778*(x - a) - 0.379*(x - a)^2  xt = 3.1         a     x      R_n(x)     f(x)    p_n(x)                For a visual representation of Taylor's formula, watch the animation in .    Taylor's Formula Animation.      Finding an upper bound for the error term without knowing the value of  Usually the value of is not explicitly known. However, we may manage to find an upper bound for the error term without knowing the exact value of . This is achieved by finding an upper bound for , where is between and , and then using this upper bound to estimate the error term.  This is the idea behind every error estimate in this section. It is used in to prove that the Taylor series of converges to for every , and in each of the three examples of .    The Remainder Estimation Theorem   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where is an upper bound for on the interval between and .    (Derive from .)     Blank workspace for deriving the remainder estimation theorem by hand.     You are not expected to know the proof of Taylor's formula itself , only to understand the statement and its implications. The proof is worked through in .  "
},
{
  "id": "thm-skel-taylor-formula",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#thm-skel-taylor-formula",
  "type": "Theorem",
  "number": "2.3.1",
  "title": "Taylor’s Formula.",
  "body": " Taylor's Formula   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where and    "
},
{
  "id": "fig-skel-taylor-formula",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#fig-skel-taylor-formula",
  "type": "Figure",
  "number": "2.3.2",
  "title": "",
  "body": " Taylor's Formula: . The Taylor polynomial agrees with at ; away from , the vertical gap between them is the remainder .     a = 1  f(x) = 0.9 + 0.55*sin(1.15*(x - 0.4)) + 0.09*x  pn(x) = f(a) + 0.5778*(x - a) - 0.379*(x - a)^2  xt = 3.1         a     x      R_n(x)     f(x)    p_n(x)               "
},
{
  "id": "fig-skel-vid-taylor-formula",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#fig-skel-vid-taylor-formula",
  "type": "Figure",
  "number": "2.3.3",
  "title": "",
  "body": " Taylor's Formula Animation.   "
},
{
  "id": "rmk-skel-error-upper-bound",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#rmk-skel-error-upper-bound",
  "type": "Remark",
  "number": "2.3.4",
  "title": "Finding an upper bound for the error term without knowing the value of <span class=\"process-math\">\\(c\\)<\/span>.",
  "body": " Finding an upper bound for the error term without knowing the value of  Usually the value of is not explicitly known. However, we may manage to find an upper bound for the error term without knowing the exact value of . This is achieved by finding an upper bound for , where is between and , and then using this upper bound to estimate the error term.  This is the idea behind every error estimate in this section. It is used in to prove that the Taylor series of converges to for every , and in each of the three examples of .  "
},
{
  "id": "thm-skel-remainder-theorem",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#thm-skel-remainder-theorem",
  "type": "Theorem",
  "number": "2.3.5",
  "title": "The Remainder Estimation Theorem.",
  "body": " The Remainder Estimation Theorem   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where is an upper bound for on the interval between and .   "
},
{
  "id": "subsec-skel-taylor-convergence",
  "level": "1",
  "url": "subsec-skel-taylor-convergence.html",
  "type": "Subsection",
  "number": "2.3.2",
  "title": "An example of a Taylor series that converges",
  "body": " An example of a Taylor series that converges  Consider the function . The Taylor series generated by at is and its remainder is   (Compute and .)     Blank box in two halves, for computing the Taylor series of e to the x at zero and its remainder.    (Show that converges to for every .)     Blank workspace for showing that the Taylor series of e to the x converges to e to the x for every real x.     Schematic graph of and its Taylor polynomials about .      f(x) = exp(x)  p1(x) = 1 + x  p2(x) = 1 + x + x^2\/2  p3(x) = 1 + x + x^2\/2 + x^3\/6  p4(x) = 1 + x + x^2\/2 + x^3\/6 + x^4\/24          f(x) = e^x      x \\gt 0     c    e^c \\mathrel{\\unicode{x3C}} e^x      x \\mathrel{\\unicode{x3C}} 0     c    e^c \\mathrel{\\unicode{x3C}} 1     e^x  p_4  p_3  p_2  p_1                      The animation in illustrates this convergence geometrically: as increases, the Taylor polynomials hug the graph of over a wider and wider interval, matching the fact that for every .    The Taylor polynomials of about converging to , followed by the remainder-theorem argument.     "
},
{
  "id": "fig-skel-exp-taylor",
  "level": "2",
  "url": "subsec-skel-taylor-convergence.html#fig-skel-exp-taylor",
  "type": "Figure",
  "number": "2.3.6",
  "title": "",
  "body": " Schematic graph of and its Taylor polynomials about .      f(x) = exp(x)  p1(x) = 1 + x  p2(x) = 1 + x + x^2\/2  p3(x) = 1 + x + x^2\/2 + x^3\/6  p4(x) = 1 + x + x^2\/2 + x^3\/6 + x^4\/24          f(x) = e^x      x \\gt 0     c    e^c \\mathrel{\\unicode{x3C}} e^x      x \\mathrel{\\unicode{x3C}} 0     c    e^c \\mathrel{\\unicode{x3C}} 1     e^x  p_4  p_3  p_2  p_1                     "
},
{
  "id": "fig-skel-exp-taylor-video",
  "level": "2",
  "url": "subsec-skel-taylor-convergence.html#fig-skel-exp-taylor-video",
  "type": "Figure",
  "number": "2.3.7",
  "title": "",
  "body": " The Taylor polynomials of about converging to , followed by the remainder-theorem argument.   "
},
{
  "id": "subsec-skel-taylor-error",
  "level": "1",
  "url": "subsec-skel-taylor-error.html",
  "type": "Subsection",
  "number": "2.3.3",
  "title": "The error in using a Taylor polynomial",
  "body": " The error in using a Taylor polynomial  Suppose we approximate by the Taylor polynomial of degree at . The error is , which is rearranged, and is given by . To bound it we need an upper bound for on the interval between and , as in . The three examples below carry out that step in three different settings.   Approximating using a Taylor polynomial   Approximate using the Taylor polynomial of degree 2 at . Find an upper bound for the error in this approximation.   Solution.      Blank box in three rows, labelled p sub 2 of x, bound on the remainder, and actual error.     shows the two graphs and the gap between them. The red curve is and the blue curve is the Taylor polynomial ; the vertical distance between the red and blue points is the error at . Check that it is smaller than the bound you found.     in red, its Taylor polynomial in blue, and the error at as the gap between the two points.        Given a desired error bound, find values of for which the approximation is guaranteed to be valid   Assume that we use the Taylor polynomial of degree 3 at to approximate . For approximately what values of can you replace by such a Taylor polynomial with an error of magnitude no greater than ?   Solution.      Blank box in three rows, for the Taylor polynomial and remainder, the bound on the remainder, and solving for the range of x.    The two interactives in and let you vary and watch the error change, and confirm that it stays below on the range you found.     in red and in blue. Drag the slider to see how the error changes with .       The error as a function of , staying below exactly on the range guaranteed by .        Finding the value of such that the error is less than a given tolerance   Find the smallest value of for which the polynomial approximation for is accurate to for values of in the interval .   Solution.      Blank box in three rows, for the bound on the remainder, the inequality to solve, and testing successive values of n.      The error of the degree approximation to on , against the tolerance .       "
},
{
  "id": "ex-skel-error-bound-exp",
  "level": "2",
  "url": "subsec-skel-taylor-error.html#ex-skel-error-bound-exp",
  "type": "Example",
  "number": "2.3.8",
  "title": "Approximating <span class=\"process-math\">\\(e^x\\)<\/span> using a Taylor polynomial.",
  "body": " Approximating using a Taylor polynomial   Approximate using the Taylor polynomial of degree 2 at . Find an upper bound for the error in this approximation.   Solution.      Blank box in three rows, labelled p sub 2 of x, bound on the remainder, and actual error.     shows the two graphs and the gap between them. The red curve is and the blue curve is the Taylor polynomial ; the vertical distance between the red and blue points is the error at . Check that it is smaller than the bound you found.     in red, its Taylor polynomial in blue, and the error at as the gap between the two points.      "
},
{
  "id": "ex-skel-error-bound-sin-range",
  "level": "2",
  "url": "subsec-skel-taylor-error.html#ex-skel-error-bound-sin-range",
  "type": "Example",
  "number": "2.3.10",
  "title": "Given a desired error bound, find values of <span class=\"process-math\">\\(x\\)<\/span> for which the approximation is guaranteed to be valid.",
  "body": " Given a desired error bound, find values of for which the approximation is guaranteed to be valid   Assume that we use the Taylor polynomial of degree 3 at to approximate . For approximately what values of can you replace by such a Taylor polynomial with an error of magnitude no greater than ?   Solution.      Blank box in three rows, for the Taylor polynomial and remainder, the bound on the remainder, and solving for the range of x.    The two interactives in and let you vary and watch the error change, and confirm that it stays below on the range you found.     in red and in blue. Drag the slider to see how the error changes with .       The error as a function of , staying below exactly on the range guaranteed by .      "
},
{
  "id": "ex-skel-error-bound-sin-degree",
  "level": "2",
  "url": "subsec-skel-taylor-error.html#ex-skel-error-bound-sin-degree",
  "type": "Example",
  "number": "2.3.13",
  "title": "Finding the value of <span class=\"process-math\">\\(n\\)<\/span> such that the error is less than a given tolerance.",
  "body": " Finding the value of such that the error is less than a given tolerance   Find the smallest value of for which the polynomial approximation for is accurate to for values of in the interval .   Solution.      Blank box in three rows, for the bound on the remainder, the inequality to solve, and testing successive values of n.      The error of the degree approximation to on , against the tolerance .      "
},
{
  "id": "subsec-skel-taylor-applications",
  "level": "1",
  "url": "subsec-skel-taylor-applications.html",
  "type": "Subsection",
  "number": "2.3.4",
  "title": "Applications of Taylor Series and Remainder Theorem",
  "body": " Applications of Taylor Series and Remainder Theorem   We begin with two uses of Taylor series that belong to single-variable calculus: computing limits of the indeterminate form , which along the way gives a proof of L'Hôpital's rule, and approximating definite integrals whose integrands have no elementary antiderivative.  The remaining three parts of this subsection are starred. Physicists often use Taylor series to approximate functions in order to simplify calculations. The first example is the kinetic energy of an object in relativistic mechanics. The second example is the approximation of the period of a pendulum. We will discuss the error in using these approximations and when it is valid to use them. Additionally, we will discuss how to use the Taylor series to estimate the value of in the last example.    Computing Limits and Integrals with Taylor Series  Taylor's formula replaces a function near a point by a polynomial plus a remainder whose size the Remainder Estimation Theorem controls. That is exactly what two problems from single-variable calculus call for: a limit of the indeterminate form , where numerator and denominator both vanish and the question is how fast , and a definite integral whose integrand has no elementary antiderivative.  We will use two Maclaurin series. The series of was found in : The series of is it comes from the geometric series : since , and for , integrating this from to term by term gives .   A limit by Taylor series   Compute    Solution.      Blank box in four rows: the numerator and denominator as series, the factoring and cancellation, the limit, and why the remaining terms vanish.       Proving L'Hôpital's rule with Taylor's formula   Let and have continuous second derivatives on an open interval containing , with and . Use Taylor's formula to prove L'Hôpital's rule:    Solution.      Blank box in four rows: Taylor's formula for f and for g, the quotient after cancelling the common factor, the limit as x tends to a, and the second equality.       Why the rule sometimes has to be applied several times  If as well, the quotient is again of the form and L'Hôpital's rule has to be applied again. Taylor's formula explains what is going on. Suppose and have continuous derivatives near , their first derivatives vanish at , and . Then Taylor's formula with gives because each remainder is at most a constant times . The limit is the ratio of the first nonzero Taylor coefficients, which is exactly what applications of L'Hôpital's rule compute. In the first nonzero coefficients were those of . Check that , with and , agrees with the limit you found.    A definite integral with no elementary antiderivative   The function has no elementary antiderivative, so the integral cannot be evaluated with the fundamental theorem of calculus. Use the Taylor polynomial of order of to approximate , bound the error with the Remainder Estimation Theorem, and find a value of that guarantees an error of at most .   Solution.      Blank box in four rows: the series with its remainder and the bound on the remainder, the integration from 0 to 1, the error bound, and the choice of n.       A non-elementary integral computed exactly   In , term-by-term integration produced a series that we could only estimate . Sometimes, however, the series produced by term-by-term integration is one we already recognize, and then the integral can be evaluated exactly , even though the integrand has no elementary antiderivative. Show that    Hint. Each power of has to be integrated against on . Use the following fact from Calculus II, proved by integration by parts Let . Then . For , integration by parts with and gives , since as . By induction, . : for every integer ,    Solution. Integrating an infinite series term by term over the unbounded interval needs a justification, and the Remainder Estimation Theorem supplies one. Let be the partial sum of the series for , a polynomial of degree . For every derivative satisfies . The Taylor polynomial of of degree has no term, so it equals , and the Remainder Estimation Theorem gives . Dividing by , . Multiplying by , integrating, and using with , the integral differs from the partial sum by at most . This bound tends to as , so the partial sums of the Leibniz series converge to the integral. Since they also converge to , the integral equals . A numerical evaluation of the integral gives , which agrees with . The bound also shows why the Leibniz series converges slowly: to guarantee an error below we need roughly terms.      Blank box in three rows: a series for the integrand, the term-by-term integration, and recognizing the resulting series.        *Approximating Relativistic Kinetic Energy   Starred section. This one is for the interested reader. It will not be examined.  In relativistic mechanics, the mass of an object moving with velocity is given by: where is the rest mass of the object and is the speed of light. Then the kinetic energy of an object of mass moving with velocity is:   In the case when , we can use the Taylor series to approximate the kinetic energy. In we will show that the kinetic energy can be approximated by the formula when . See for a comparison of the relativistic kinetic energy and its Newtonian approximation.   Relativistic versus Newtonian kinetic energy. The relativistic energy races toward a wall at the speed of light , while the Newtonian energy follows a gentle parabola; the two are approximately in agreement only when .      Krel(v) = 1\/sqrt(1 - v^2) - 1  Knewt(v) = v^2\/2               c  0    \\text{Relativistic}\\, K    \\text{Newtonian} \\,K     \\text{For}\\, v \\ll c: K_{\\text{rel}} \\approx K_{\\text{new}}                 Newtonian kinetic energy as an approximation to relativistic kinetic energy when   Show that the kinetic energy of an object moving with velocity can be approximated by the formula when .   Solution.      Blank workspace for approximating the relativistic kinetic energy when v is much smaller than c.    When , we can therefore approximate the kinetic energy as:      Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy   Assume that a car is moving with a velocity of ( miles per hour). Use the remainder's theorem to estimate the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy of the car. The speed of light is .   Solution.      Blank workspace for estimating the error in the Newtonian kinetic energy formula for the car.        *Small-Angle Approximation for a Pendulum   Starred section. This one is for the interested reader. It will not be examined.  We begin this section by briefly reviewing the forces acting on a simple pendulum and how the small-angle approximation allows us to treat its motion as simple harmonic motion.  The bob moves along the arc, so only the component of gravity tangent to that arc drives the motion. Resolving the weight into a component along the string ( , balanced by the string tension ) and a component tangent to the arc, as shown in , gives the restoring force   The minus sign indicates that the force always points back toward the equilibrium (straight-down) position. This is not Hooke's law: the force is proportional to , not to the displacement itself, so the motion is not exactly simple harmonic. Writing the arc displacement as , we would need to be proportional to that is, to for the motion to be simple harmonic.  The small-angle approximation bridges this gap. From the Taylor series when is small (in radians) the higher-order terms are negligible and . The restoring force then becomes which is Hooke's law with effective spring constant .  This is exactly what fixes the period. Newton's second law turns Hooke's law into the equation of motion Notice that the mass cancels. The equation says that is a function whose second derivative is a negative multiple of itself, and the functions with that property are the sines and cosines: writing , every solution has the form which you can verify by differentiating twice. The number is the angular frequency, and and repeat when increases by . So the motion repeats after a time with , giving   Thus, for small swings the pendulum behaves as a simple harmonic oscillator, with the period , which is independent of both the amplitude and the mass. Taylor's Remainder Theorem (see ) enables us to quantify how small must be for this approximation.   Forces on a simple pendulum. The weight resolves into a component along the string (balanced by the tension ) and a component tangent to the arc, which acts as the restoring force.     theta = radians(33)  fscale = 0.6  ft = 0.62  pivot = (0, 0)  bob = (sin(theta), -cos(theta))  mgEnd = (sin(theta), -cos(theta) - fscale)  ftEnd = (sin(theta) - ft*sin(theta), -cos(theta) + ft*cos(theta))  sinEnd = (sin(theta) - fscale*sin(theta)*cos(theta), -cos(theta) - fscale*sin(theta)*sin(theta))  cosEnd = (sin(theta) + fscale*cos(theta)*sin(theta), -cos(theta) - fscale*cos(theta)*cos(theta))          \\ell  \\theta   \\ell\\sin\\theta  x   \\overrightarrow{\\mathbf{F}}_T   m\\overrightarrow{\\mathbf{g}}   mg\\sin\\theta   mg\\cos\\theta   m                  Forces on a simple pendulum. The weight resolves into a radial component along the string, balanced by the tension , and a tangential component directed toward equilibrium, which acts as the restoring force. For small angles, gives .      Simple Harmonic Motion of a Pendulum as an Approximation   Use the remainder theorem to analyze the claim made in Giancoli's textbook that for small angles, . Specifically, show that the error is less than for angles below .  Here is the exact quote from Giancoli's textbook:    For angles less than , the difference between (in radians) and is less than .     Solution.      Blank workspace for checking Giancoli's claim about the small-angle approximation.        *Approximating the value of using Taylor series   Starred section. This one is for the interested reader. It will not be examined.  In this subsection, we will discuss how to approximate the value of using Taylor series. We will use the Taylor series for , which centered at is    Approximating using the Taylor series for   Use the Taylor series for to approximate the value of . Use Taylor's Remainder Theorem to find an upper bound for the error in this approximation, and show that the error decreases as the order of the Taylor polynomial increases.   Solution.      Blank workspace for approximating pi with the arctangent series and bounding the error.    For the record: the derivatives of satisfy and the resulting error bound is The bound goes to zero as , but very slowly: to guarantee an error of at most one needs .     As we saw in the previous example, Taylor series approached very slowly. In the project below, we will see how to use the so-called Euler's formula to approximate much faster. As you may know, there are many other methods to approximate , which we will not cover here.   Computing with Euler's identity   In we approximated by evaluating the Taylor series at , and Taylor's Remainder Theorem gave the error bound , which decreases very slowly. In this guided problem we compute far more efficiently using Euler's identity  which lets us evaluate the Taylor series at the small arguments and , where it converges much faster.    Proving Euler's identity   Let and . Use the addition formula to prove that .     Blank box in two rows, for computing the tangent of the sum and for the argument pinning down the angle.       The approximation   Let be the Taylor polynomial of order for centered at . Use Euler's identity to explain why Write out this approximation explicitly for .     Blank box in two rows, for justifying the approximation and for evaluating it at n equals three.       Bounding the error with the Remainder Theorem   In we showed that the derivatives of satisfy . Use to show that for  and conclude that      Blank box in two rows, for bounding the arctangent remainder and for combining the two remainders into the stated bound.       How much better is it?   Evaluate the error bound for and compare it with the bound obtained in for the same order. Then find the smallest for which the bound guarantees an error of at most .     Blank box in two rows, for evaluating the bound at n equals nine and for finding the smallest n meeting the tolerance.       The video below shows the approximation converging to , and compares its error, together with the Remainder-Theorem bound, against the much slower method at .    The error of Euler's-identity approximation (with its bound ) decreasing geometrically as increases, compared with the series at .         "
},
{
  "id": "ex-skel-taylor-limit-arctan-sin",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-taylor-limit-arctan-sin",
  "type": "Example",
  "number": "2.3.15",
  "title": "A <span class=\"process-math\">\\(\\frac{0}{0}\\)<\/span> limit by Taylor series.",
  "body": " A limit by Taylor series   Compute    Solution.      Blank box in four rows: the numerator and denominator as series, the factoring and cancellation, the limit, and why the remaining terms vanish.     "
},
{
  "id": "ex-skel-taylor-lhopital",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-taylor-lhopital",
  "type": "Example",
  "number": "2.3.16",
  "title": "Proving L’Hôpital’s rule with Taylor’s formula.",
  "body": " Proving L'Hôpital's rule with Taylor's formula   Let and have continuous second derivatives on an open interval containing , with and . Use Taylor's formula to prove L'Hôpital's rule:    Solution.      Blank box in four rows: Taylor's formula for f and for g, the quotient after cancelling the common factor, the limit as x tends to a, and the second equality.     "
},
{
  "id": "rmk-skel-lhopital-higher-order",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#rmk-skel-lhopital-higher-order",
  "type": "Remark",
  "number": "2.3.17",
  "title": "Why the rule sometimes has to be applied several times.",
  "body": " Why the rule sometimes has to be applied several times  If as well, the quotient is again of the form and L'Hôpital's rule has to be applied again. Taylor's formula explains what is going on. Suppose and have continuous derivatives near , their first derivatives vanish at , and . Then Taylor's formula with gives because each remainder is at most a constant times . The limit is the ratio of the first nonzero Taylor coefficients, which is exactly what applications of L'Hôpital's rule compute. In the first nonzero coefficients were those of . Check that , with and , agrees with the limit you found.  "
},
{
  "id": "ex-skel-taylor-integral-exp",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-taylor-integral-exp",
  "type": "Example",
  "number": "2.3.18",
  "title": "A definite integral with no elementary antiderivative.",
  "body": " A definite integral with no elementary antiderivative   The function has no elementary antiderivative, so the integral cannot be evaluated with the fundamental theorem of calculus. Use the Taylor polynomial of order of to approximate , bound the error with the Remainder Estimation Theorem, and find a value of that guarantees an error of at most .   Solution.      Blank box in four rows: the series with its remainder and the bound on the remainder, the integration from 0 to 1, the error bound, and the choice of n.     "
},
{
  "id": "ex-skel-taylor-integral-exp-sin",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-taylor-integral-exp-sin",
  "type": "Example",
  "number": "2.3.19",
  "title": "A non-elementary integral computed exactly.",
  "body": " A non-elementary integral computed exactly   In , term-by-term integration produced a series that we could only estimate . Sometimes, however, the series produced by term-by-term integration is one we already recognize, and then the integral can be evaluated exactly , even though the integrand has no elementary antiderivative. Show that    Hint. Each power of has to be integrated against on . Use the following fact from Calculus II, proved by integration by parts Let . Then . For , integration by parts with and gives , since as . By induction, . : for every integer ,    Solution. Integrating an infinite series term by term over the unbounded interval needs a justification, and the Remainder Estimation Theorem supplies one. Let be the partial sum of the series for , a polynomial of degree . For every derivative satisfies . The Taylor polynomial of of degree has no term, so it equals , and the Remainder Estimation Theorem gives . Dividing by , . Multiplying by , integrating, and using with , the integral differs from the partial sum by at most . This bound tends to as , so the partial sums of the Leibniz series converge to the integral. Since they also converge to , the integral equals . A numerical evaluation of the integral gives , which agrees with . The bound also shows why the Leibniz series converges slowly: to guarantee an error below we need roughly terms.      Blank box in three rows: a series for the integrand, the term-by-term integration, and recognizing the resulting series.     "
},
{
  "id": "fig-skel-ke-cartoon",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#fig-skel-ke-cartoon",
  "type": "Figure",
  "number": "2.3.20",
  "title": "",
  "body": " Relativistic versus Newtonian kinetic energy. The relativistic energy races toward a wall at the speed of light , while the Newtonian energy follows a gentle parabola; the two are approximately in agreement only when .      Krel(v) = 1\/sqrt(1 - v^2) - 1  Knewt(v) = v^2\/2               c  0    \\text{Relativistic}\\, K    \\text{Newtonian} \\,K     \\text{For}\\, v \\ll c: K_{\\text{rel}} \\approx K_{\\text{new}}               "
},
{
  "id": "ex-skel-newtonian-ke",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-newtonian-ke",
  "type": "Example",
  "number": "2.3.21",
  "title": "Newtonian kinetic energy as an approximation to relativistic kinetic energy when <span class=\"process-math\">\\(v \\ll c\\)<\/span>.",
  "body": " Newtonian kinetic energy as an approximation to relativistic kinetic energy when   Show that the kinetic energy of an object moving with velocity can be approximated by the formula when .   Solution.      Blank workspace for approximating the relativistic kinetic energy when v is much smaller than c.    When , we can therefore approximate the kinetic energy as:    "
},
{
  "id": "ex-skel-error-newtonian-ke",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-error-newtonian-ke",
  "type": "Example",
  "number": "2.3.22",
  "title": "Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy.",
  "body": " Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy   Assume that a car is moving with a velocity of ( miles per hour). Use the remainder's theorem to estimate the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy of the car. The speed of light is .   Solution.      Blank workspace for estimating the error in the Newtonian kinetic energy formula for the car.     "
},
{
  "id": "fig-skel-pendulum-forces",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#fig-skel-pendulum-forces",
  "type": "Figure",
  "number": "2.3.23",
  "title": "",
  "body": " Forces on a simple pendulum. The weight resolves into a component along the string (balanced by the tension ) and a component tangent to the arc, which acts as the restoring force.     theta = radians(33)  fscale = 0.6  ft = 0.62  pivot = (0, 0)  bob = (sin(theta), -cos(theta))  mgEnd = (sin(theta), -cos(theta) - fscale)  ftEnd = (sin(theta) - ft*sin(theta), -cos(theta) + ft*cos(theta))  sinEnd = (sin(theta) - fscale*sin(theta)*cos(theta), -cos(theta) - fscale*sin(theta)*sin(theta))  cosEnd = (sin(theta) + fscale*cos(theta)*sin(theta), -cos(theta) - fscale*cos(theta)*cos(theta))          \\ell  \\theta   \\ell\\sin\\theta  x   \\overrightarrow{\\mathbf{F}}_T   m\\overrightarrow{\\mathbf{g}}   mg\\sin\\theta   mg\\cos\\theta   m               "
},
{
  "id": "fig-skel-pendulum-forces-video",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#fig-skel-pendulum-forces-video",
  "type": "Figure",
  "number": "2.3.24",
  "title": "",
  "body": " Forces on a simple pendulum. The weight resolves into a radial component along the string, balanced by the tension , and a tangential component directed toward equilibrium, which acts as the restoring force. For small angles, gives .   "
},
{
  "id": "ex-skel-small-angle-pendulum",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-small-angle-pendulum",
  "type": "Example",
  "number": "2.3.25",
  "title": "Simple Harmonic Motion of a Pendulum as an Approximation.",
  "body": " Simple Harmonic Motion of a Pendulum as an Approximation   Use the remainder theorem to analyze the claim made in Giancoli's textbook that for small angles, . Specifically, show that the error is less than for angles below .  Here is the exact quote from Giancoli's textbook:    For angles less than , the difference between (in radians) and is less than .     Solution.      Blank workspace for checking Giancoli's claim about the small-angle approximation.     "
},
{
  "id": "ex-skel-approx-pi-arctan",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-approx-pi-arctan",
  "type": "Example",
  "number": "2.3.26",
  "title": "Approximating <span class=\"process-math\">\\(\\pi\\)<\/span> using the Taylor series for <span class=\"process-math\">\\(\\arctan(x)\\)<\/span>.",
  "body": " Approximating using the Taylor series for   Use the Taylor series for to approximate the value of . Use Taylor's Remainder Theorem to find an upper bound for the error in this approximation, and show that the error decreases as the order of the Taylor polynomial increases.   Solution.      Blank workspace for approximating pi with the arctangent series and bounding the error.    For the record: the derivatives of satisfy and the resulting error bound is The bound goes to zero as , but very slowly: to guarantee an error of at most one needs .   "
},
{
  "id": "proj-skel-euler-pi",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#proj-skel-euler-pi",
  "type": "Project",
  "number": "2.3.4.1",
  "title": "Computing <span class=\"process-math\">\\(\\pi\\)<\/span> with Euler’s identity.",
  "body": " Computing with Euler's identity   In we approximated by evaluating the Taylor series at , and Taylor's Remainder Theorem gave the error bound , which decreases very slowly. In this guided problem we compute far more efficiently using Euler's identity  which lets us evaluate the Taylor series at the small arguments and , where it converges much faster.    Proving Euler's identity   Let and . Use the addition formula to prove that .     Blank box in two rows, for computing the tangent of the sum and for the argument pinning down the angle.       The approximation   Let be the Taylor polynomial of order for centered at . Use Euler's identity to explain why Write out this approximation explicitly for .     Blank box in two rows, for justifying the approximation and for evaluating it at n equals three.       Bounding the error with the Remainder Theorem   In we showed that the derivatives of satisfy . Use to show that for  and conclude that      Blank box in two rows, for bounding the arctangent remainder and for combining the two remainders into the stated bound.       How much better is it?   Evaluate the error bound for and compare it with the bound obtained in for the same order. Then find the smallest for which the bound guarantees an error of at most .     Blank box in two rows, for evaluating the bound at n equals nine and for finding the smallest n meeting the tolerance.       The video below shows the approximation converging to , and compares its error, together with the Remainder-Theorem bound, against the much slower method at .    The error of Euler's-identity approximation (with its bound ) decreasing geometrically as increases, compared with the series at .      "
},
{
  "id": "subsec-skel-taylor-proof",
  "level": "1",
  "url": "subsec-skel-taylor-proof.html",
  "type": "Subsection",
  "number": "2.3.5",
  "title": "Proof of the remainder theorem",
  "body": " Proof of the remainder theorem  In this subsection, we will provide a proof of the remainder theorem.  Let be a function that has continuous derivatives on an open interval containing . We want to show that for each and for each positive integer , there exists a number between and such that where and   To prove this, we will first prove the following lemma:    Let be a function that is -times differentiable. Also, suppose that and , where . Then there exists a number between and such that .     Proof.      Blank workspace for proving the lemma.     The error function and its derivatives are zero at the point of expansion  Note that for the error function , we have .    Completing the proof.      Blank workspace for completing the proof of the remainder theorem.    "
},
{
  "id": "lemma-skel-mvt-zeros",
  "level": "2",
  "url": "subsec-skel-taylor-proof.html#lemma-skel-mvt-zeros",
  "type": "Lemma",
  "number": "2.3.28",
  "title": "",
  "body": "  Let be a function that is -times differentiable. Also, suppose that and , where . Then there exists a number between and such that .   "
},
{
  "id": "rmk-skel-zero-error-function",
  "level": "2",
  "url": "subsec-skel-taylor-proof.html#rmk-skel-zero-error-function",
  "type": "Remark",
  "number": "2.3.29",
  "title": "The error function and its derivatives are zero at the point of expansion.",
  "body": " The error function and its derivatives are zero at the point of expansion  Note that for the error function , we have .  "
},
{
  "id": "subsec-skel-3d-coordinate-system",
  "level": "1",
  "url": "subsec-skel-3d-coordinate-system.html",
  "type": "Subsection",
  "number": "3.1.1",
  "title": "The Rectangular Coordinate System",
  "body": " The Rectangular Coordinate System  To locate a point in the plane we need two numbers; to locate a point in space we need three. In this section we set up the rectangular coordinate system in space, which is the setting for everything that follows. We then measure distance, describe spheres, and practice translating between an equation and the surface or region it represents.  We will study the Cartesian coordinate system, which is also known as the rectangular coordinate system . We choose a point in space, called the origin , and three mutually perpendicular lines through it, called the coordinate axes and labelled the -, -, and -axis. A point in space is then described by an ordered triple , where , , and are the signed distances from the origin along the three axes.  On the axes below, mark off units along the -axis, then units parallel to the -axis, then units parallel to the -axis, and label the point you reach.     Empty set of three-dimensional coordinate axes labelled x, y, and z, meeting at the origin O, for plotting the point P with coordinates a, b, c.    The three axes must follow the right-hand rule : if the index finger of the right hand points along the positive -axis and the middle finger points along the positive -axis, then the thumb points along the positive -axis. illustrates this convention; the square corner marks in that figure are a reminder that the three axes are mutually orthogonal, so each pair of axes meets at a right angle. Every coordinate system in this course is arranged this way.  The right-hand rule will return in , where we use it in a second form to determine the direction of the cross product of two vectors.   The right-hand rule. With the index finger of the right hand along the positive -axis and the middle finger along the positive -axis, the thumb points along the positive -axis. The square corner marks record that the three axes are mutually orthogonal: each pair of axes meets at a right angle, even though the drawing on the page must distort those angles.    A right hand with the index finger extended along the positive x axis, the middle finger bent to point along the positive y axis, and the thumb extended upward along the positive z axis. A small arc marks the angle between the index and middle fingers. Three magenta square corner marks at the origin, one for each pair of axes, indicate that the x, y, and z axes are mutually perpendicular.      Now plot the point on the axes below.     Empty set of three-dimensional coordinate axes, extended in the negative x and negative z directions, for plotting the point negative 4, 3, negative 5.    "
},
{
  "id": "subsec-skel-3d-coordinate-system-3",
  "level": "2",
  "url": "subsec-skel-3d-coordinate-system.html#subsec-skel-3d-coordinate-system-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "rectangular coordinate system origin coordinate axes "
},
{
  "id": "subsec-skel-3d-coordinate-system-6",
  "level": "2",
  "url": "subsec-skel-3d-coordinate-system.html#subsec-skel-3d-coordinate-system-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "right-hand rule "
},
{
  "id": "fig-skel-3d-right-hand",
  "level": "2",
  "url": "subsec-skel-3d-coordinate-system.html#fig-skel-3d-right-hand",
  "type": "Figure",
  "number": "3.1.1",
  "title": "",
  "body": " The right-hand rule. With the index finger of the right hand along the positive -axis and the middle finger along the positive -axis, the thumb points along the positive -axis. The square corner marks record that the three axes are mutually orthogonal: each pair of axes meets at a right angle, even though the drawing on the page must distort those angles.    A right hand with the index finger extended along the positive x axis, the middle finger bent to point along the positive y axis, and the thumb extended upward along the positive z axis. A small arc marks the angle between the index and middle fingers. Three magenta square corner marks at the origin, one for each pair of axes, indicate that the x, y, and z axes are mutually perpendicular.     "
},
{
  "id": "subsec-skel-3d-planes-octants",
  "level": "1",
  "url": "subsec-skel-3d-planes-octants.html",
  "type": "Subsection",
  "number": "3.1.2",
  "title": "Coordinate Planes and Octants",
  "body": " Coordinate Planes and Octants  The three coordinate axes determine three coordinate planes . The -plane is the plane containing the - and -axes, and it is described by the single equation ; similarly the -plane is and the -plane is . These three planes are shown in .   The three coordinate planes: the -plane , the -plane , and the -plane . They divide space into eight octants.    Three shaded rectangles meeting at the origin at right angles represent the three coordinate planes. The horizontal one is the x y plane where z equals zero, and the two vertical ones are the x z plane where y equals zero and the y z plane where x equals zero.      In the plane the two axes create four quadrants; in space the three coordinate planes create eight octants . The first octant is the one in which , , and are all positive.  From , record the sign pattern of the octant a point lies in.     Blank box with three rows, for the sign pattern of the first octant, the sign pattern of the octant below it, and a count of the octants having a negative coordinate.    More generally, equations such as , , and represent planes parallel to the -, -, and -planes respectively. Each of these equations places one restriction on a point of space and leaves the other two coordinates free, so each describes a plane. Consequently a point can be thought of as the intersection of three such planes: the point of is the intersection of the planes , , and .   A point as the intersection of three planes. The planes , , and meet pairwise in three lines, and all three lines meet in the single point .    Three shaded planes, one for x equals 1, one for y equals 1, and one for z equals 1, intersect one another at right angles. Each pair of planes meets in a red line: the planes x equals 1 and y equals 1 meet in a vertical line, the planes x equals 1 and z equals 1 meet in a line running in the y direction, and the planes y equals 1 and z equals 1 meet in a line running in the x direction. All three red lines cross at the single common point, marked in green and labelled P with coordinates 1, 1, 1.      "
},
{
  "id": "subsec-skel-3d-planes-octants-2",
  "level": "2",
  "url": "subsec-skel-3d-planes-octants.html#subsec-skel-3d-planes-octants-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "coordinate planes "
},
{
  "id": "fig-skel-3d-coordinate-planes",
  "level": "2",
  "url": "subsec-skel-3d-planes-octants.html#fig-skel-3d-coordinate-planes",
  "type": "Figure",
  "number": "3.1.2",
  "title": "",
  "body": " The three coordinate planes: the -plane , the -plane , and the -plane . They divide space into eight octants.    Three shaded rectangles meeting at the origin at right angles represent the three coordinate planes. The horizontal one is the x y plane where z equals zero, and the two vertical ones are the x z plane where y equals zero and the y z plane where x equals zero.     "
},
{
  "id": "subsec-skel-3d-planes-octants-4",
  "level": "2",
  "url": "subsec-skel-3d-planes-octants.html#subsec-skel-3d-planes-octants-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "octants first octant "
},
{
  "id": "fig-skel-3d-three-planes",
  "level": "2",
  "url": "subsec-skel-3d-planes-octants.html#fig-skel-3d-three-planes",
  "type": "Figure",
  "number": "3.1.3",
  "title": "",
  "body": " A point as the intersection of three planes. The planes , , and meet pairwise in three lines, and all three lines meet in the single point .    Three shaded planes, one for x equals 1, one for y equals 1, and one for z equals 1, intersect one another at right angles. Each pair of planes meets in a red line: the planes x equals 1 and y equals 1 meet in a vertical line, the planes x equals 1 and z equals 1 meet in a line running in the y direction, and the planes y equals 1 and z equals 1 meet in a line running in the x direction. All three red lines cross at the single common point, marked in green and labelled P with coordinates 1, 1, 1.     "
},
{
  "id": "subsec-skel-3d-distance",
  "level": "1",
  "url": "subsec-skel-3d-distance.html",
  "type": "Subsection",
  "number": "3.1.3",
  "title": "Distance Between Two Points",
  "body": " Distance Between Two Points  The distance between two points and is denoted by and can be computed with the Pythagorean theorem. As shows, the segment is the diagonal of a rectangular box whose edges are parallel to the coordinate axes.   The segment is the diagonal of a box with edges parallel to the coordinate axes.    A rectangular box with edges parallel to the coordinate axes, drawn in a three dimensional coordinate system. The point P one, with coordinates x one, y one, z one, sits at the near lower corner of the box, and the point P two, with coordinates x two, y two, z two, sits at the opposite upper corner.      Derive the distance formula from that box.     Blank box in three rows, for the Pythagorean theorem in the base triangle, the Pythagorean theorem in the vertical triangle, and the distance formula that results from combining them.    Record the formula you obtained here, so it is easy to find later.   Distance in Space  For and ,    The video in builds the box of one edge at a time and applies the Pythagorean theorem twice, in the same two steps. Use it to check the derivation you just wrote.   Deriving the distance formula in space by applying the Pythagorean theorem twice: first in the base triangle , then in the vertical triangle .    "
},
{
  "id": "fig-skel-3d-distance",
  "level": "2",
  "url": "subsec-skel-3d-distance.html#fig-skel-3d-distance",
  "type": "Figure",
  "number": "3.1.4",
  "title": "",
  "body": " The segment is the diagonal of a box with edges parallel to the coordinate axes.    A rectangular box with edges parallel to the coordinate axes, drawn in a three dimensional coordinate system. The point P one, with coordinates x one, y one, z one, sits at the near lower corner of the box, and the point P two, with coordinates x two, y two, z two, sits at the opposite upper corner.     "
},
{
  "id": "fig-skel-video-distance-formula",
  "level": "2",
  "url": "subsec-skel-3d-distance.html#fig-skel-video-distance-formula",
  "type": "Figure",
  "number": "3.1.5",
  "title": "",
  "body": " Deriving the distance formula in space by applying the Pythagorean theorem twice: first in the base triangle , then in the vertical triangle .   "
},
{
  "id": "subsec-skel-3d-spheres",
  "level": "1",
  "url": "subsec-skel-3d-spheres.html",
  "type": "Subsection",
  "number": "3.1.4",
  "title": "Spheres",
  "body": " Spheres  A sphere of radius is the set of all points whose distance from a fixed center equals , as in .   A sphere of radius centered at : the set of all points at distance from the center.    A shaded sphere with its center marked and a segment of length a drawn from the center to a point P on the surface, illustrating that every point of the sphere is the same distance a from the center.      Turn that description into an equation.     Blank box in two rows, for the distance condition defining a sphere and for the equation of the sphere obtained by squaring it.     Equation of a Sphere  The sphere of radius centered at is     Recognizing a Sphere by Completing the Square   Describe the geometric surface represented by the following equation.    Solution.      Blank box with a large upper region for completing the square and a lower row split into a space for the center and a space for the radius.      "
},
{
  "id": "subsec-skel-3d-spheres-2",
  "level": "2",
  "url": "subsec-skel-3d-spheres.html#subsec-skel-3d-spheres-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "sphere "
},
{
  "id": "fig-skel-3d-sphere",
  "level": "2",
  "url": "subsec-skel-3d-spheres.html#fig-skel-3d-sphere",
  "type": "Figure",
  "number": "3.1.6",
  "title": "",
  "body": " A sphere of radius centered at : the set of all points at distance from the center.    A shaded sphere with its center marked and a segment of length a drawn from the center to a point P on the surface, illustrating that every point of the sphere is the same distance a from the center.     "
},
{
  "id": "ex-skel-3d-complete-square",
  "level": "2",
  "url": "subsec-skel-3d-spheres.html#ex-skel-3d-complete-square",
  "type": "Example",
  "number": "3.1.7",
  "title": "Recognizing a Sphere by Completing the Square.",
  "body": " Recognizing a Sphere by Completing the Square   Describe the geometric surface represented by the following equation.    Solution.      Blank box with a large upper region for completing the square and a lower row split into a space for the center and a space for the radius.     "
},
{
  "id": "subsec-skel-3d-describing-regions",
  "level": "1",
  "url": "subsec-skel-3d-describing-regions.html",
  "type": "Subsection",
  "number": "3.1.5",
  "title": "Describing Regions in Space",
  "body": " Describing Regions in Space  A single equation in , , and normally describes a surface, two simultaneous equations describe the curve where two surfaces meet, and inequalities describe solid regions. The next example collects several of these situations.   Describing Equations and Inequalities Geometrically   Describe the geometrical meaning of the following equalities and inequalities.            Solution.      Blank box divided into seven labelled rows, A through G, one for the description of each equation or inequality.    Now sketch parts A , B , D , and E on the four sets of axes below.     Empty three-dimensional axes labelled A, for sketching the plane x equals 1.     Empty three-dimensional axes labelled B, for sketching the line where the planes x equals 1 and y equals 2 meet.     Empty axes drawn in the picture plane, labelled D, for sketching the half spherical shell.     Empty axes drawn in the picture plane, labelled E, for sketching the infinite cylinder of radius one about the z axis.    Parts F and G are both built from the cylinder of part E . Sketch them on the axes below, and say in one line what changed.     Empty axes labelled F, for sketching the cylinder of radius one cut down to the slab between z equals negative one and z equals one.     Empty axes labelled G, for sketching the circle where the cylinder of radius one meets the plane z equals 3.      "
},
{
  "id": "ex-skel-3d-describe",
  "level": "2",
  "url": "subsec-skel-3d-describing-regions.html#ex-skel-3d-describe",
  "type": "Example",
  "number": "3.1.8",
  "title": "Describing Equations and Inequalities Geometrically.",
  "body": " Describing Equations and Inequalities Geometrically   Describe the geometrical meaning of the following equalities and inequalities.            Solution.      Blank box divided into seven labelled rows, A through G, one for the description of each equation or inequality.    Now sketch parts A , B , D , and E on the four sets of axes below.     Empty three-dimensional axes labelled A, for sketching the plane x equals 1.     Empty three-dimensional axes labelled B, for sketching the line where the planes x equals 1 and y equals 2 meet.     Empty axes drawn in the picture plane, labelled D, for sketching the half spherical shell.     Empty axes drawn in the picture plane, labelled E, for sketching the infinite cylinder of radius one about the z axis.    Parts F and G are both built from the cylinder of part E . Sketch them on the axes below, and say in one line what changed.     Empty axes labelled F, for sketching the cylinder of radius one cut down to the slab between z equals negative one and z equals one.     Empty axes labelled G, for sketching the circle where the cylinder of radius one meets the plane z equals 3.     "
},
{
  "id": "subsec-skel-vec-definitions",
  "level": "1",
  "url": "subsec-skel-vec-definitions.html",
  "type": "Subsection",
  "number": "3.2.1",
  "title": "Definitions, Terminology, and Notation",
  "body": " Definitions, Terminology, and Notation  Some quantities can be described using real numbers alone, such as time or temperature. To describe other quantities we need a direction as well as a magnitude. Consider the velocity of a car: we need to know both the speed of the car and its direction of motion to specify its velocity completely. For instance, we might say that the car is moving with speed miles per hour in the direction of north. Such quantities are referred to as vector quantities , and they are the subject of this section.  A vector is a directed line segment from an initial point  to a terminal point  , and is denoted by . We denote the length of a vector by . See .   A vector is a directed line segment. It carries two pieces of information: a direction, shown by the arrowhead, and a magnitude, which is its length .          A    B    \\text{initial point}    \\text{terminal point}    \\overrightarrow{AB}               Two vectors are equal if they have the same direction and the same magnitude. Notice that this definition says nothing about where a vector is located: a vector may be moved around the plane freely, and as long as its direction and length are unchanged it is the same vector. The vectors shown in are all equal to each other, .   Four equal vectors. They have different initial points, but the same direction and the same length, so . Only begins at the origin.            A    B    C    D    O    P    E    F                Only one of the vectors in starts from the origin. We say that is in standard position , and we denote it by a bold letter such as , which is also referred to as the standard position vector .  In 2D, if the initial point of a vector is the origin, i.e. , and its final point is , then the component form of the vector is . In 3D, if the initial point of a vector is the origin, i.e. , and its final point is , then the component form of the vector is .   The vector and its standard position vector . The two arrows are equal as vectors; only the second one begins at the origin.    A three dimensional coordinate system. A blue arrow runs from the point P to the point Q. A second arrow of the same length and direction, drawn in magenta, runs from the origin to the point with coordinates v one, v two, v three. Dashed lines drop from the tip of the magenta arrow to show its three components along the axes.      Read the components of off .     Blank box in two rows, one for the components of the standard position vector in terms of the coordinates of P and Q, and one for its length.     Components and Length  For and , the standard position vector of is and its magnitude is     Length and Standard Position Vector      Compute the length of the vector with the initial point and the final point .    Find the standard position vector corresponding to this vector.      Solution.      Blank box in three rows, for the length of the vector P Q, for its standard position vector, and for the check that the two lengths agree.      "
},
{
  "id": "subsec-skel-vec-definitions-2",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector quantities "
},
{
  "id": "subsec-skel-vec-definitions-3",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector initial point terminal point "
},
{
  "id": "fig-skel-vec-directed-segment",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#fig-skel-vec-directed-segment",
  "type": "Figure",
  "number": "3.2.1",
  "title": "",
  "body": " A vector is a directed line segment. It carries two pieces of information: a direction, shown by the arrowhead, and a magnitude, which is its length .          A    B    \\text{initial point}    \\text{terminal point}    \\overrightarrow{AB}              "
},
{
  "id": "subsec-skel-vec-definitions-5",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "equal "
},
{
  "id": "fig-skel-vec-equal",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#fig-skel-vec-equal",
  "type": "Figure",
  "number": "3.2.2",
  "title": "",
  "body": " Four equal vectors. They have different initial points, but the same direction and the same length, so . Only begins at the origin.            A    B    C    D    O    P    E    F               "
},
{
  "id": "subsec-skel-vec-definitions-7",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "standard position standard position vector "
},
{
  "id": "subsec-skel-vec-definitions-8",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "component form "
},
{
  "id": "fig-skel-vec-components",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#fig-skel-vec-components",
  "type": "Figure",
  "number": "3.2.3",
  "title": "",
  "body": " The vector and its standard position vector . The two arrows are equal as vectors; only the second one begins at the origin.    A three dimensional coordinate system. A blue arrow runs from the point P to the point Q. A second arrow of the same length and direction, drawn in magenta, runs from the origin to the point with coordinates v one, v two, v three. Dashed lines drop from the tip of the magenta arrow to show its three components along the axes.     "
},
{
  "id": "ex-skel-vec-length",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#ex-skel-vec-length",
  "type": "Example",
  "number": "3.2.4",
  "title": "Length and Standard Position Vector.",
  "body": " Length and Standard Position Vector      Compute the length of the vector with the initial point and the final point .    Find the standard position vector corresponding to this vector.      Solution.      Blank box in three rows, for the length of the vector P Q, for its standard position vector, and for the check that the two lengths agree.     "
},
{
  "id": "subsec-skel-vec-algebra",
  "level": "1",
  "url": "subsec-skel-vec-algebra.html",
  "type": "Subsection",
  "number": "3.2.2",
  "title": "Vector Algebra Operations",
  "body": " Vector Algebra Operations   Vector Addition   Let and . The sum of and is the vector      Parallelogram law. The parallelogram law tells us how to add two vectors geometrically, and is described in . Placing the tail of at the head of produces the sum as the third side of a triangle; equivalently, drawing both vectors from a common initial point makes the sum the diagonal of the parallelogram they span.   The parallelogram law: head to tail on the left, the diagonal of the parallelogram on the right.         x  y     x  y              Adding Two Vectors   Add the following two vectors geometrically and algebraically.    Solution.      Blank box for the algebraic computation of the sum of the two vectors.     Empty coordinate grid running from negative four to three horizontally and negative one to four vertically, for drawing the two vectors and the parallelogram whose diagonal is their sum.       Scalar Multiplication   Let and let be a scalar. The scalar multiple  is the vector     Note that both definitions can be reduced to the 2D case simply by removing the last components of the vectors.  Scaling a vector by scales its length by . Show this.     Blank workspace for showing that the length of k times u equals the absolute value of k times the length of u.     Length of a Scalar Multiple      The vector has the same length as ; however, the two vectors point in opposite directions. In general the length of is times the length of , and if the two vectors point in the same direction, whereas if they point in opposite directions. shows several examples.   Scalar multiples of . Multiplying by or stretches the vector without turning it; multiplying by stretches it and reverses its direction.           \\mathbf u    1.5\\,\\mathbf u    2\\,\\mathbf u    -2\\,\\mathbf u                 Vector Subtraction   Subtraction is handled with the same idea: the difference  means so we reverse and then add. Geometrically, is the vector that points from the head of to the head of when both are drawn from a common initial point.     Adding and Subtracting Geometrically   Given the two vectors and , find and geometrically.   Solution.      Empty coordinate grid running from negative three to three horizontally and negative three to four vertically, for drawing the two vectors, the reversed vector, and the two parallelograms.     Blank box in two rows, for the components of the sum and of the difference read off the grid.      The operations satisfy the familiar algebraic rules collected in .   Properties of Vector Operations   Let , , be vectors and , be scalars. Then     "
},
{
  "id": "def-skel-vec-addition",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#def-skel-vec-addition",
  "type": "Definition",
  "number": "3.2.5",
  "title": "Vector Addition.",
  "body": " Vector Addition   Let and . The sum of and is the vector    "
},
{
  "id": "subsec-skel-vec-algebra-3",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#subsec-skel-vec-algebra-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Parallelogram law. "
},
{
  "id": "fig-skel-vec-parallelogram",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#fig-skel-vec-parallelogram",
  "type": "Figure",
  "number": "3.2.6",
  "title": "",
  "body": " The parallelogram law: head to tail on the left, the diagonal of the parallelogram on the right.         x  y     x  y            "
},
{
  "id": "ex-skel-vec-add",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#ex-skel-vec-add",
  "type": "Example",
  "number": "3.2.7",
  "title": "Adding Two Vectors.",
  "body": " Adding Two Vectors   Add the following two vectors geometrically and algebraically.    Solution.      Blank box for the algebraic computation of the sum of the two vectors.     Empty coordinate grid running from negative four to three horizontally and negative one to four vertically, for drawing the two vectors and the parallelogram whose diagonal is their sum.     "
},
{
  "id": "def-skel-vec-scalar",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#def-skel-vec-scalar",
  "type": "Definition",
  "number": "3.2.8",
  "title": "Scalar Multiplication.",
  "body": " Scalar Multiplication   Let and let be a scalar. The scalar multiple  is the vector    "
},
{
  "id": "fig-skel-vec-scalar",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#fig-skel-vec-scalar",
  "type": "Figure",
  "number": "3.2.9",
  "title": "",
  "body": " Scalar multiples of . Multiplying by or stretches the vector without turning it; multiplying by stretches it and reverses its direction.           \\mathbf u    1.5\\,\\mathbf u    2\\,\\mathbf u    -2\\,\\mathbf u               "
},
{
  "id": "def-skel-vec-subtraction",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#def-skel-vec-subtraction",
  "type": "Definition",
  "number": "3.2.10",
  "title": "Vector Subtraction.",
  "body": " Vector Subtraction   Subtraction is handled with the same idea: the difference  means so we reverse and then add. Geometrically, is the vector that points from the head of to the head of when both are drawn from a common initial point.   "
},
{
  "id": "ex-skel-vec-add-subtract",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#ex-skel-vec-add-subtract",
  "type": "Example",
  "number": "3.2.11",
  "title": "Adding and Subtracting Geometrically.",
  "body": " Adding and Subtracting Geometrically   Given the two vectors and , find and geometrically.   Solution.      Empty coordinate grid running from negative three to three horizontally and negative three to four vertically, for drawing the two vectors, the reversed vector, and the two parallelograms.     Blank box in two rows, for the components of the sum and of the difference read off the grid.     "
},
{
  "id": "thm-skel-vec-properties",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#thm-skel-vec-properties",
  "type": "Theorem",
  "number": "3.2.12",
  "title": "Properties of Vector Operations.",
  "body": " Properties of Vector Operations   Let , , be vectors and , be scalars. Then    "
},
{
  "id": "subsec-skel-vec-unit",
  "level": "1",
  "url": "subsec-skel-vec-unit.html",
  "type": "Subsection",
  "number": "3.2.3",
  "title": "Unit Vectors",
  "body": " Unit Vectors  Vectors of length one are referred to as unit vectors . The standard unit vectors are the ones pointing in the positive direction of , , and , and they are denoted by , , and respectively, as in .   Empty axes for the standard unit vectors , , and , and for the decomposition of a vector into components along the axes.    A three dimensional coordinate system with x, y and z axes and nothing drawn on it.      Combining and , any vector can be written as a linear combination of , , and as   To find a unit vector pointing in the same direction as a nonzero vector , we divide by its own length. We write , read a hat , for the resulting unit vector: From now on a hat always marks a vector of length one, as it does for the standard unit vectors , , and .  Check that really does produce a unit vector.     Blank workspace, one line high, for verifying that a hat has length one.     Standard Unit Vectors and a Unit Direction   Consider the two vectors and .   Express in terms of the standard unit vectors.    Find the unit vector in the direction of .      Solution.      Blank box in three rows, for the sum written with the standard unit vectors, for its length, and for the unit vector in its direction.      "
},
{
  "id": "subsec-skel-vec-unit-2",
  "level": "2",
  "url": "subsec-skel-vec-unit.html#subsec-skel-vec-unit-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "unit vectors standard unit vectors "
},
{
  "id": "fig-skel-vec-ijk",
  "level": "2",
  "url": "subsec-skel-vec-unit.html#fig-skel-vec-ijk",
  "type": "Figure",
  "number": "3.2.13",
  "title": "",
  "body": " Empty axes for the standard unit vectors , , and , and for the decomposition of a vector into components along the axes.    A three dimensional coordinate system with x, y and z axes and nothing drawn on it.     "
},
{
  "id": "ex-skel-vec-unit",
  "level": "2",
  "url": "subsec-skel-vec-unit.html#ex-skel-vec-unit",
  "type": "Example",
  "number": "3.2.14",
  "title": "Standard Unit Vectors and a Unit Direction.",
  "body": " Standard Unit Vectors and a Unit Direction   Consider the two vectors and .   Express in terms of the standard unit vectors.    Find the unit vector in the direction of .      Solution.      Blank box in three rows, for the sum written with the standard unit vectors, for its length, and for the unit vector in its direction.     "
},
{
  "id": "subsec-skel-dot-product",
  "level": "1",
  "url": "subsec-skel-dot-product.html",
  "type": "Subsection",
  "number": "3.3.1",
  "title": "The Dot Product and the Angle between Two Vectors",
  "body": " The Dot Product and the Angle between Two Vectors  Consider two vectors and , and let , as shown in . By the law of cosines,    The vectors , , and , together with the angle between and .     u=(1.5,4)  v=(4,1)  w=u-v       \\mathbf u    \\mathbf v    \\mathbf w    \\theta                 Proving the law of cosines: drop a perpendicular from the tip of and apply the Pythagorean theorem to the right triangle whose hypotenuse is .    Now compute a second way, in components, and compare the two answers.     Blank box in three rows, for the component expansion of the length of w squared, for equating it with the law of cosines, and for the resulting formula for the cosine of the angle.     Angle between Two Vectors   Let and be two nonzero vectors, and let , with , be the angle between them. Then      Dot Product   The term in the numerator of is known as the dot product of the two vectors and , and is denoted .        Computing a dot product   Let and . Compute , and use it to find the angle between and .   Solution.      Blank box in four rows, for the dot product and the predicted type of angle, for the two lengths, for the cosine of the angle, and for the angle itself.       Orthogonal vectors  If the two vectors and are orthogonal, then , which means . Conversely, if and are two vectors such that , then and are orthogonal.       A right triangle detected with the dot product   Consider the triangle with vertices , , and . Show that this is a right triangle using the dot product and the orthogonality criterion .   Solution.      Empty coordinate grid running from negative two and a half to two and a half in both directions, for plotting the triangle with vertices A, B, and C.     Blank box in two rows, for the two vectors leaving the right-angle vertex together with their dot product, and for the conclusion.       The remaining angles of the triangle   For the triangle of , calculate the remaining angles.   Solution.      Blank box in two rows, one for the computation of the angle at vertex A and one for the angle at vertex B.       Properties of the Dot Product    If , , and are any vectors and is a scalar, then             Prove properties 1, 3, and 4.     Blank box in three labelled rows, one for the proof of each of properties one, three, and four of the dot product.     "
},
{
  "id": "fig-skel-law-of-cosines",
  "level": "2",
  "url": "subsec-skel-dot-product.html#fig-skel-law-of-cosines",
  "type": "Figure",
  "number": "3.3.1",
  "title": "",
  "body": " The vectors , , and , together with the angle between and .     u=(1.5,4)  v=(4,1)  w=u-v       \\mathbf u    \\mathbf v    \\mathbf w    \\theta               "
},
{
  "id": "fig-skel-law-of-cosines-video",
  "level": "2",
  "url": "subsec-skel-dot-product.html#fig-skel-law-of-cosines-video",
  "type": "Figure",
  "number": "3.3.2",
  "title": "",
  "body": " Proving the law of cosines: drop a perpendicular from the tip of and apply the Pythagorean theorem to the right triangle whose hypotenuse is .   "
},
{
  "id": "thm-skel-angle-formula",
  "level": "2",
  "url": "subsec-skel-dot-product.html#thm-skel-angle-formula",
  "type": "Theorem",
  "number": "3.3.3",
  "title": "Angle between Two Vectors.",
  "body": " Angle between Two Vectors   Let and be two nonzero vectors, and let , with , be the angle between them. Then    "
},
{
  "id": "def-skel-dot-product",
  "level": "2",
  "url": "subsec-skel-dot-product.html#def-skel-dot-product",
  "type": "Definition",
  "number": "3.3.4",
  "title": "Dot Product.",
  "body": " Dot Product   The term in the numerator of is known as the dot product of the two vectors and , and is denoted .      "
},
{
  "id": "ex-skel-dot-product-compute",
  "level": "2",
  "url": "subsec-skel-dot-product.html#ex-skel-dot-product-compute",
  "type": "Example",
  "number": "3.3.5",
  "title": "Computing a dot product.",
  "body": " Computing a dot product   Let and . Compute , and use it to find the angle between and .   Solution.      Blank box in four rows, for the dot product and the predicted type of angle, for the two lengths, for the cosine of the angle, and for the angle itself.     "
},
{
  "id": "skel-remark-orthogonal",
  "level": "2",
  "url": "subsec-skel-dot-product.html#skel-remark-orthogonal",
  "type": "Remark",
  "number": "3.3.6",
  "title": "Orthogonal vectors.",
  "body": " Orthogonal vectors  If the two vectors and are orthogonal, then , which means . Conversely, if and are two vectors such that , then and are orthogonal.     "
},
{
  "id": "ex-skel-right-triangle",
  "level": "2",
  "url": "subsec-skel-dot-product.html#ex-skel-right-triangle",
  "type": "Example",
  "number": "3.3.7",
  "title": "A right triangle detected with the dot product.",
  "body": " A right triangle detected with the dot product   Consider the triangle with vertices , , and . Show that this is a right triangle using the dot product and the orthogonality criterion .   Solution.      Empty coordinate grid running from negative two and a half to two and a half in both directions, for plotting the triangle with vertices A, B, and C.     Blank box in two rows, for the two vectors leaving the right-angle vertex together with their dot product, and for the conclusion.     "
},
{
  "id": "ex-skel-remaining-angles",
  "level": "2",
  "url": "subsec-skel-dot-product.html#ex-skel-remaining-angles",
  "type": "Example",
  "number": "3.3.8",
  "title": "The remaining angles of the triangle.",
  "body": " The remaining angles of the triangle   For the triangle of , calculate the remaining angles.   Solution.      Blank box in two rows, one for the computation of the angle at vertex A and one for the angle at vertex B.     "
},
{
  "id": "fact-skel-properties",
  "level": "2",
  "url": "subsec-skel-dot-product.html#fact-skel-properties",
  "type": "Fact",
  "number": "3.3.9",
  "title": "",
  "body": "  If , , and are any vectors and is a scalar, then            "
},
{
  "id": "subsec-skel-projection",
  "level": "1",
  "url": "subsec-skel-projection.html",
  "type": "Subsection",
  "number": "3.3.2",
  "title": "Projection of <span class=\"process-math\">\\(\\mathbf u\\)<\/span> in the Direction of <span class=\"process-math\">\\(\\mathbf v\\)<\/span>",
  "body": " Projection of in the Direction of  The dot product measures how much two vectors point in the same direction. This section turns that measurement into a vector: given and , we ask how much of lies along . The answer is the projection of onto , and it lets us split any vector into a part that points along and a part perpendicular to it. That decomposition is what makes the dot product useful in practice it is how we find the component of a force along a direction of motion, as in , or the component of gravity down a slope.  The projection of in the direction of is denoted , and is shown in .   The vectors and , for the projection of in the direction of and the perpendicular component .         \\mathbf v    \\mathbf u    \\theta               Build the projection formula from that picture.     Blank box in three rows, for the projection written as a length times a unit direction, for the substitution of the cosine of the angle, and for the simplified projection formula.     Projection Formula         Writing as Two Vectors, One Parallel and One Perpendicular to  As can be seen in , is parallel to , and the vector is perpendicular to it. Also, the sum of these two vectors equals . This means we can write as      Blank box in two rows, for writing u as its projection onto v plus the remainder, and for substituting the projection formula to fill in equation (3.3.6).     The projection of onto as a shadow cast by light from above.     Decomposing a vector into parallel and perpendicular parts   Consider the two vectors and . Write as a sum of two vectors, one of which is parallel to and the other perpendicular to it.   Solution.      Blank box in four rows, for the dot product and the length of v, for the parallel component, for the perpendicular component, and for the orthogonality check.    To achieve a visual understanding of this decomposition, watch the video below.   Decomposing into , lying in the -plane along , and , pointing straight up.       Concept Check   Everything in rests on the claim read off from : that is parallel to , and that is perpendicular to . A picture is not a proof. Explain why each half of the claim is true.     Blank box in two labelled rows, one for the parallel half of the claim and a taller one for the perpendicular half.        The Big Picture  The map below gathers the ideas of this section so far on one page: the dot product and the angle between two vectors, and the projection of one vector onto another. An arrow between two topics means the second builds on the first, and the gold arrows mark a derivation, where a formula follows from the topic behind it.  Every topic on the map is a link to the part of the section where it is covered. For comfortable reading, open the map full size in a new tab .      "
},
{
  "id": "subsec-skel-projection-2",
  "level": "2",
  "url": "subsec-skel-projection.html#subsec-skel-projection-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "projection "
},
{
  "id": "fig-skel-projection",
  "level": "2",
  "url": "subsec-skel-projection.html#fig-skel-projection",
  "type": "Figure",
  "number": "3.3.10",
  "title": "",
  "body": " The vectors and , for the projection of in the direction of and the perpendicular component .         \\mathbf v    \\mathbf u    \\theta              "
},
{
  "id": "fact-skel-projection-formula",
  "level": "2",
  "url": "subsec-skel-projection.html#fact-skel-projection-formula",
  "type": "Fact",
  "number": "3.3.11",
  "title": "Projection Formula.",
  "body": " Projection Formula       "
},
{
  "id": "fig-skel-projection-shadow",
  "level": "2",
  "url": "subsec-skel-projection.html#fig-skel-projection-shadow",
  "type": "Figure",
  "number": "3.3.12",
  "title": "",
  "body": " The projection of onto as a shadow cast by light from above.   "
},
{
  "id": "ex-skel-decomposition",
  "level": "2",
  "url": "subsec-skel-projection.html#ex-skel-decomposition",
  "type": "Example",
  "number": "3.3.13",
  "title": "Decomposing a vector into parallel and perpendicular parts.",
  "body": " Decomposing a vector into parallel and perpendicular parts   Consider the two vectors and . Write as a sum of two vectors, one of which is parallel to and the other perpendicular to it.   Solution.      Blank box in four rows, for the dot product and the length of v, for the parallel component, for the perpendicular component, and for the orthogonality check.    To achieve a visual understanding of this decomposition, watch the video below.   Decomposing into , lying in the -plane along , and , pointing straight up.     "
},
{
  "id": "skel-check-projection-decomposition",
  "level": "2",
  "url": "subsec-skel-projection.html#skel-check-projection-decomposition",
  "type": "Checkpoint",
  "number": "3.3.15",
  "title": "Concept Check.",
  "body": " Concept Check   Everything in rests on the claim read off from : that is parallel to , and that is perpendicular to . A picture is not a proof. Explain why each half of the claim is true.     Blank box in two labelled rows, one for the parallel half of the claim and a taller one for the perpendicular half.     "
},
{
  "id": "subsec-skel-work",
  "level": "1",
  "url": "subsec-skel-work.html",
  "type": "Subsection",
  "number": "3.3.3",
  "title": "Application in Physics: Work",
  "body": " Application in Physics: Work  Consider the scenario in which a constant force causes an object to move from point to point , as shown in . The vector is often denoted and is referred to as the displacement vector . The work done by the force is then   Work    where is the magnitude of the force in the direction of motion, as computed in .     A constant force acting on an object causing a displacement from to .     A force displaces an object from to along the displacement vector . The reference segment shows the magnitude of the force in the direction of motion, .     P=(0,0)  Q=(4,0)  Fv=(2,1.5)  R=(6,0)   P  Q   \\mathbf D    \\mathbf F     \\theta    \\|\\mathbf F\\|\\cos\\theta                    Computing work done by a force   A force is given by the vector and moves a particle from the point to the point . Find the work done.   Solution.      Blank box in two rows, one for the displacement vector and one for the work done.    For more help, watch the video below.   Set up the work computation: build the displacement vector first, then take the dot product. What do you get?       Gravity on an incline   Suppose a mass of is resting on an inclined plane. Gravity exerts a force equivalent to on the object, where is the gravitational acceleration. Suppose the incline is tilted at a angle. Compute the components of the force that are parallel and perpendicular to the inclined plane.   Forces acting on a mass on a incline: the weight resolves into a component down the slope and a component into the surface, with .          30^{\\circ}      \\overrightarrow{F}   \\overrightarrow{F}_{\\parallel}   \\overrightarrow{F}_{\\perp}                 Solution.      Blank box in four rows, for the magnitude and vector form of the weight, for the unit vector down the slope, for the component parallel to the incline, and for the component perpendicular to it.     Decomposing gravity on a incline: the parallel component pulls the mass down the slope, and the perpendicular component presses it into the surface.      "
},
{
  "id": "subsec-skel-work-2",
  "level": "2",
  "url": "subsec-skel-work.html#subsec-skel-work-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "displacement vector "
},
{
  "id": "def-skel-work",
  "level": "2",
  "url": "subsec-skel-work.html#def-skel-work",
  "type": "Definition",
  "number": "3.3.16",
  "title": "Work.",
  "body": " Work    where is the magnitude of the force in the direction of motion, as computed in .   "
},
{
  "id": "fig-skel-work-force",
  "level": "2",
  "url": "subsec-skel-work.html#fig-skel-work-force",
  "type": "Figure",
  "number": "3.3.17",
  "title": "",
  "body": " A constant force acting on an object causing a displacement from to .   "
},
{
  "id": "fig-skel-work",
  "level": "2",
  "url": "subsec-skel-work.html#fig-skel-work",
  "type": "Figure",
  "number": "3.3.18",
  "title": "",
  "body": " A force displaces an object from to along the displacement vector . The reference segment shows the magnitude of the force in the direction of motion, .     P=(0,0)  Q=(4,0)  Fv=(2,1.5)  R=(6,0)   P  Q   \\mathbf D    \\mathbf F     \\theta    \\|\\mathbf F\\|\\cos\\theta                  "
},
{
  "id": "ex-skel-work",
  "level": "2",
  "url": "subsec-skel-work.html#ex-skel-work",
  "type": "Example",
  "number": "3.3.19",
  "title": "Computing work done by a force.",
  "body": " Computing work done by a force   A force is given by the vector and moves a particle from the point to the point . Find the work done.   Solution.      Blank box in two rows, one for the displacement vector and one for the work done.    For more help, watch the video below.   Set up the work computation: build the displacement vector first, then take the dot product. What do you get?     "
},
{
  "id": "ex-skel-inclined-plane",
  "level": "2",
  "url": "subsec-skel-work.html#ex-skel-inclined-plane",
  "type": "Example",
  "number": "3.3.21",
  "title": "Gravity on an incline.",
  "body": " Gravity on an incline   Suppose a mass of is resting on an inclined plane. Gravity exerts a force equivalent to on the object, where is the gravitational acceleration. Suppose the incline is tilted at a angle. Compute the components of the force that are parallel and perpendicular to the inclined plane.   Forces acting on a mass on a incline: the weight resolves into a component down the slope and a component into the surface, with .          30^{\\circ}      \\overrightarrow{F}   \\overrightarrow{F}_{\\parallel}   \\overrightarrow{F}_{\\perp}                 Solution.      Blank box in four rows, for the magnitude and vector form of the weight, for the unit vector down the slope, for the component parallel to the incline, and for the component perpendicular to it.     Decomposing gravity on a incline: the parallel component pulls the mass down the slope, and the perpendicular component presses it into the surface.     "
},
{
  "id": "subsec-skel-data-science",
  "level": "1",
  "url": "subsec-skel-data-science.html",
  "type": "Subsection",
  "number": "3.3.4",
  "title": "*Application in Data Science: Measuring Similarity in Tastes",
  "body": " *Application in Data Science: Measuring Similarity in Tastes   Starred section. This one is for the interested reader. It will not be examined.  Every time a streaming service tells you because you watched Sinners , some piece of software has decided that your taste resembles the taste of other people in its database. Deciding whose taste resembles whose can be framed as a geometry problem, and one tool that can help us decide is the dot product.  The first step is to turn taste into a vector. Fix a list of movies and ask each person to rate every one of them on a scale from to , where means loved it , means I want those two hours back , and means indifference. Reading the ratings off in the same order for everybody turns each person into a vector, and the question do these two people have similar taste? becomes a question about the angle between two vectors, which by is exactly what the dot product measures.   Angular Distance and Cosine Similarity   Let and be two nonzero vectors. Their angular distance is the angle between them, obtained from , The quantity appearing inside is called the cosine similarity of and . The smaller the angular distance, the more similar the two vectors.    Angular distance asks how nearly do these two vectors point the same way? Notice that it is completely blind to the lengths of and : multiplying either vector by a positive number leaves untouched. We will come back to what that means for moviegoers.   Two Movies at a Time  Two movies give vectors in , which we can draw. Take two of the ten films nominated for Best Picture at the 2026 Academy Awards, Sinners and Hamnet , and record each person's rating of Sinners as the first component and of Hamnet as the second. Mehdi, Norm, and Popcorn rate them as follows: Mehdi and Norm both enjoyed the two films; Popcorn sat through both of them and regretted it. shows the three taste vectors.   The taste vectors (Mehdi), (Norm), and (Popcorn). The angle is the angular distance between and .     m=(4,5)  n=(5,3)  d=(-4,-2)        \\theta   🤓  😎  🤪  Mehdi  Norm  Popcorn                 Who should watch a movie together?   Using the taste vectors above, rank the three pairs by angular distance.   Solution.    Angular distance between the three taste vectors.    Pair      Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn       Blank box in two rows, one for the lengths and dot products behind the table and one for the conclusion about which pair has the most similar taste.        Angular Distance Ignores Enthusiasm  Suppose Ray, Vera, and Gus rate the same two films as in .   Ray, Vera, and Gus. Ray's vector lies along Gus's vector , so their angular distance is , even though Gus handed out far more generous ratings.     r=(2,2)  v=(5,4)  g=(5,5)       😐  🤩  🥳  Ray  Vera  Gus               Find and .     Blank box in three rows, for the angular distance between Ray and Gus with its reason, for the angular distance between Vera and Gus, and for the interpretation.      More Movies, More Dimensions  Nothing above depended on there being exactly two movies. With movies, a person's taste vector is in , the dot product of becomes a sum of products, , and the length of a vector becomes . The angular distance of carries over verbatim:   We can no longer draw the picture, but every formula still applies, and the language of still means something: two taste vectors with are orthogonal, an angular distance of , which here says that knowing one person's ratings tells you nothing about the other's. This is what makes the dot product useful in practice. A streaming service with titles works in , and finding the users nearest to you is still nothing more than the arithmetic in .   All ten nominees   List the ten 2026 Best Picture nominees alphabetically Bugonia , F1 , Frankenstein , Hamnet , Marty Supreme , One Battle After Another , The Secret Agent , Sentimental Value , Sinners , Train Dreams and suppose Mehdi, Norm, and Popcorn rate all ten: (The fourth and ninth entries are the Hamnet and Sinners ratings from before.) Which pair has the most similar taste?   Solution.    Angular distance across all ten nominees.    Pair      Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn       Blank box in two rows, one for the lengths and dot products of the three ten-dimensional taste vectors and one for the comparison with the two-movie table.      Ten components are a lot to handle by hand, and a real recommender system deals with thousands. The cell below carries out the computation of . Press Evaluate to run it and check the table you just filled in, then edit the ratings and run it again to see whose taste your own vector is closest to.    "
},
{
  "id": "def-skel-angular-distance",
  "level": "2",
  "url": "subsec-skel-data-science.html#def-skel-angular-distance",
  "type": "Definition",
  "number": "3.3.24",
  "title": "Angular Distance and Cosine Similarity.",
  "body": " Angular Distance and Cosine Similarity   Let and be two nonzero vectors. Their angular distance is the angle between them, obtained from , The quantity appearing inside is called the cosine similarity of and . The smaller the angular distance, the more similar the two vectors.   "
},
{
  "id": "fig-skel-taste-vectors-2d",
  "level": "2",
  "url": "subsec-skel-data-science.html#fig-skel-taste-vectors-2d",
  "type": "Figure",
  "number": "3.3.25",
  "title": "",
  "body": " The taste vectors (Mehdi), (Norm), and (Popcorn). The angle is the angular distance between and .     m=(4,5)  n=(5,3)  d=(-4,-2)        \\theta   🤓  😎  🤪  Mehdi  Norm  Popcorn               "
},
{
  "id": "ex-skel-taste-2d",
  "level": "2",
  "url": "subsec-skel-data-science.html#ex-skel-taste-2d",
  "type": "Example",
  "number": "3.3.26",
  "title": "Who should watch a movie together?",
  "body": " Who should watch a movie together?   Using the taste vectors above, rank the three pairs by angular distance.   Solution.    Angular distance between the three taste vectors.    Pair      Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn       Blank box in two rows, one for the lengths and dot products behind the table and one for the conclusion about which pair has the most similar taste.     "
},
{
  "id": "fig-skel-taste-disagree",
  "level": "2",
  "url": "subsec-skel-data-science.html#fig-skel-taste-disagree",
  "type": "Figure",
  "number": "3.3.28",
  "title": "",
  "body": " Ray, Vera, and Gus. Ray's vector lies along Gus's vector , so their angular distance is , even though Gus handed out far more generous ratings.     r=(2,2)  v=(5,4)  g=(5,5)       😐  🤩  🥳  Ray  Vera  Gus              "
},
{
  "id": "ex-skel-taste-10d",
  "level": "2",
  "url": "subsec-skel-data-science.html#ex-skel-taste-10d",
  "type": "Example",
  "number": "3.3.29",
  "title": "All ten nominees.",
  "body": " All ten nominees   List the ten 2026 Best Picture nominees alphabetically Bugonia , F1 , Frankenstein , Hamnet , Marty Supreme , One Battle After Another , The Secret Agent , Sentimental Value , Sinners , Train Dreams and suppose Mehdi, Norm, and Popcorn rate all ten: (The fourth and ninth entries are the Hamnet and Sinners ratings from before.) Which pair has the most similar taste?   Solution.    Angular distance across all ten nominees.    Pair      Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn       Blank box in two rows, one for the lengths and dot products of the three ten-dimensional taste vectors and one for the comparison with the two-movie table.     "
},
{
  "id": "subsec-skel-cross-definition",
  "level": "1",
  "url": "subsec-skel-cross-definition.html",
  "type": "Subsection",
  "number": "3.4.1",
  "title": "Definition and Properties of the Cross Product",
  "body": " Definition and Properties of the Cross Product   The Cross Product (First Definition)   Given two vectors and in , the cross product  is the vector defined by where , with , is the angle between and , and is the unit vector orthogonal to both and whose direction is given by the right-hand rule.    The magnitude of is equal to the area of the parallelogram built on the two vectors and , as shown in .   The parallelogram built on the vectors and , with base and height .     u=(2,3)  v=(5,0)        \\mathbf u    \\mathbf v    \\theta               Read the area of that parallelogram off the figure, and compare it with .     Blank box in two rows, one for the area of the parallelogram as base times height and one for the reason the absolute value of the sine is needed.     Area of the Parallelogram        The vector is the unit vector that determines the direction of using the right-hand rule. Note that is orthogonal (perpendicular) to both vectors, as shown in .   The cross product points in the direction of the unit vector , given by the right-hand rule, and is orthogonal to both and ; its length is .     Two equivalent right-hand rules for .    Index Middle Thumb method.   Index finger along u, middle finger along v, thumb along u cross v.     Rotating-fingers method.   Fingers curl from u toward v, thumb points along u cross v.       Parallel Vectors   From , it follows that the cross product of two parallel vectors is zero.       Say why follows, in one line.     Blank workspace for explaining why the cross product of two parallel vectors is the zero vector.     Properties of the Cross Product   If , , and are any vectors and , are scalars, then             Property 4 is the one that has no analogue for the dot product, so prove it.     Blank box in two rows, one for the comparison of the first components of the two cross products and one for the statement in words.      Show that .   Solution.      Blank box in two rows, one for the four-term expansion of the product and one for its simplification.       Computing a cross product using the first definition   Use to compute    , and also ;    , where and is a vector of length lying in the -plane, making an angle of with measured counterclockwise.      Solution.      Blank box in four rows, for i cross j, for j cross i, for the cross product in part two, and for the check against the area of the parallelogram.      "
},
{
  "id": "def-skel-cross-product",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#def-skel-cross-product",
  "type": "Definition",
  "number": "3.4.1",
  "title": "The Cross Product (First Definition).",
  "body": " The Cross Product (First Definition)   Given two vectors and in , the cross product  is the vector defined by where , with , is the angle between and , and is the unit vector orthogonal to both and whose direction is given by the right-hand rule.   "
},
{
  "id": "fig-skel-parallelogram-area",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fig-skel-parallelogram-area",
  "type": "Figure",
  "number": "3.4.2",
  "title": "",
  "body": " The parallelogram built on the vectors and , with base and height .     u=(2,3)  v=(5,0)        \\mathbf u    \\mathbf v    \\theta              "
},
{
  "id": "fact-skel-parallelogram-area",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fact-skel-parallelogram-area",
  "type": "Fact",
  "number": "3.4.3",
  "title": "Area of the Parallelogram.",
  "body": " Area of the Parallelogram       "
},
{
  "id": "fig-skel-cross-product-video",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fig-skel-cross-product-video",
  "type": "Figure",
  "number": "3.4.4",
  "title": "",
  "body": " The cross product points in the direction of the unit vector , given by the right-hand rule, and is orthogonal to both and ; its length is .   "
},
{
  "id": "fig-skel-right-hand-rule-illustration",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fig-skel-right-hand-rule-illustration",
  "type": "Figure",
  "number": "3.4.5",
  "title": "",
  "body": " Two equivalent right-hand rules for .    Index Middle Thumb method.   Index finger along u, middle finger along v, thumb along u cross v.     Rotating-fingers method.   Fingers curl from u toward v, thumb points along u cross v.     "
},
{
  "id": "fact-skel-parallel-vectors",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fact-skel-parallel-vectors",
  "type": "Fact",
  "number": "3.4.6",
  "title": "Parallel Vectors.",
  "body": " Parallel Vectors   From , it follows that the cross product of two parallel vectors is zero.      "
},
{
  "id": "thm-skel-cross-properties",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#thm-skel-cross-properties",
  "type": "Theorem",
  "number": "3.4.7",
  "title": "Properties of the Cross Product.",
  "body": " Properties of the Cross Product   If , , and are any vectors and , are scalars, then            "
},
{
  "id": "skel-exercise-cross-identity",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#skel-exercise-cross-identity",
  "type": "Checkpoint",
  "number": "3.4.8",
  "title": "",
  "body": "  Show that .   Solution.      Blank box in two rows, one for the four-term expansion of the product and one for its simplification.     "
},
{
  "id": "ex-skel-cross-geometric",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#ex-skel-cross-geometric",
  "type": "Example",
  "number": "3.4.9",
  "title": "Computing a cross product using the first definition.",
  "body": " Computing a cross product using the first definition   Use to compute    , and also ;    , where and is a vector of length lying in the -plane, making an angle of with measured counterclockwise.      Solution.      Blank box in four rows, for i cross j, for j cross i, for the cross product in part two, and for the check against the area of the parallelogram.     "
},
{
  "id": "subsec-skel-cross-components",
  "level": "1",
  "url": "subsec-skel-cross-components.html",
  "type": "Subsection",
  "number": "3.4.2",
  "title": "Second Definition of the Cross Product",
  "body": " Second Definition of the Cross Product  Writing the vectors in components gives another definition for the cross product.   The Cross Product (Second Definition)   If and , then     One way to remember the second definition of the cross product is to write it as a determinant: where    Computing a cross product   Calculate the cross product if and .   Solution.      Blank box in two rows, one for the determinant computation of the cross product and one for the orthogonality check.       Computing a vector perpendicular to two other vectors   Consider the points , , and . Find a unit vector which is orthogonal to both and .   Solution.      Blank box in four rows, for the two vectors, for their cross product, for the unit normal vector, and for the second unit normal vector.     The unit vector is orthogonal to both and , and hence to the plane through the points , , and .       Computing the area of a triangle   Find the area of the triangle with the vertices , , and . Note that these are the same points that we had in the previous example.   Solution.      Blank box in two rows, one for the area of the parallelogram and one for the area of the triangle.       The Big Picture  The map below gathers the ideas of this section so far on one page: the two definitions of the cross product and what each one tells us. An arrow between two topics means the second builds on the first, and the gold arrows mark a derivation, where a formula follows from the topic behind it.  Every topic on the map is a link to the part of the section where it is covered. For comfortable reading, open the map full size in a new tab .      "
},
{
  "id": "def-skel-cross-components",
  "level": "2",
  "url": "subsec-skel-cross-components.html#def-skel-cross-components",
  "type": "Definition",
  "number": "3.4.10",
  "title": "The Cross Product (Second Definition).",
  "body": " The Cross Product (Second Definition)   If and , then    "
},
{
  "id": "ex-skel-cross-compute",
  "level": "2",
  "url": "subsec-skel-cross-components.html#ex-skel-cross-compute",
  "type": "Example",
  "number": "3.4.11",
  "title": "Computing a cross product.",
  "body": " Computing a cross product   Calculate the cross product if and .   Solution.      Blank box in two rows, one for the determinant computation of the cross product and one for the orthogonality check.     "
},
{
  "id": "ex-skel-perpendicular-vector",
  "level": "2",
  "url": "subsec-skel-cross-components.html#ex-skel-perpendicular-vector",
  "type": "Example",
  "number": "3.4.12",
  "title": "Computing a vector perpendicular to two other vectors.",
  "body": " Computing a vector perpendicular to two other vectors   Consider the points , , and . Find a unit vector which is orthogonal to both and .   Solution.      Blank box in four rows, for the two vectors, for their cross product, for the unit normal vector, and for the second unit normal vector.     The unit vector is orthogonal to both and , and hence to the plane through the points , , and .     "
},
{
  "id": "ex-skel-triangle-area",
  "level": "2",
  "url": "subsec-skel-cross-components.html#ex-skel-triangle-area",
  "type": "Example",
  "number": "3.4.14",
  "title": "Computing the area of a triangle.",
  "body": " Computing the area of a triangle   Find the area of the triangle with the vertices , , and . Note that these are the same points that we had in the previous example.   Solution.      Blank box in two rows, one for the area of the parallelogram and one for the area of the triangle.     "
},
{
  "id": "subsec-skel-true-false",
  "level": "1",
  "url": "subsec-skel-true-false.html",
  "type": "Subsection",
  "number": "3.4.3",
  "title": "True or False?",
  "body": " True or False?   True or False   Let and be two vectors in . Then, is perpendicular to .    Justify your answer.     Blank workspace for justifying the first true or false statement.     True or False   Let and be two standard unit vectors in . Then, .    Justify your answer.     Blank workspace for justifying the second true or false statement.    "
},
{
  "id": "skel-exercise-true-false-1",
  "level": "2",
  "url": "subsec-skel-true-false.html#skel-exercise-true-false-1",
  "type": "Checkpoint",
  "number": "3.4.15",
  "title": "True or False.",
  "body": " True or False   Let and be two vectors in . Then, is perpendicular to .   "
},
{
  "id": "skel-exercise-true-false-2",
  "level": "2",
  "url": "subsec-skel-true-false.html#skel-exercise-true-false-2",
  "type": "Checkpoint",
  "number": "3.4.16",
  "title": "True or False.",
  "body": " True or False   Let and be two standard unit vectors in . Then, .   "
},
{
  "id": "subsec-skel-torque",
  "level": "1",
  "url": "subsec-skel-torque.html",
  "type": "Subsection",
  "number": "3.4.4",
  "title": "*Application: Torque",
  "body": " *Application: Torque   Starred section. This one is for the interested reader. It will not be examined.  One of the well known physical applications of the cross product is torque , the rotational analog of force. A force makes an object accelerate; a torque makes it rotate . How effective a force is at producing rotation depends not only on its magnitude, but also on where it is applied and in what direction . Think of pushing a door: pushing hard near the hinge barely moves it, while a light push at the doorknob swings it open easily. Pushing at the doorknob but toward the hinge does nothing at all. The cross product captures all three scenarios and more.   Torque   Suppose a force is applied at a point whose position vector relative to the axis of rotation is . The torque produced by is the vector       Interactive view of . The force is applied at the head of , and the torque points along the axis of rotation.     Everything we know about the cross product now translates into physics. By , the magnitude of the torque is where is the angle between and , and the direction of is given by the right-hand rule: points along the axis of rotation, and curling the fingers of the right hand from toward gives the sense of the rotation. Torque has units of meter-newtons ( ) in SI.  The quantity in can be grouped in two useful ways, shown in . Write down the two groupings.     Blank box in three rows, for the torque grouped as force times lever arm, for the torque grouped as distance times perpendicular force, and for the reason the two agree.     The two groupings of . In both pictures the axis of rotation passes through , perpendicular to the page, the force is applied at , and is the angle between and ; the two products are equal because each is .    Force times lever arm: .           \\theta      O  P   \\overrightarrow{r}    \\overrightarrow{F}    r_\\perp    r_\\perp = \\|\\overrightarrow{r}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = r_\\perp\\|\\overrightarrow{F}\\|                   Distance times perpendicular force: .            \\theta     O  P   \\overrightarrow{r}    \\overrightarrow{F}    F_\\perp    F_\\parallel    F_\\parallel \\text{ produces no rotation}    F_\\perp = \\|\\overrightarrow{F}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = \\|\\overrightarrow{r}\\|F_\\perp                    The first grouping, shown in , says the torque is the force times the lever arm  , the perpendicular distance from the axis to the line along which the force acts. The second, shown in , says it is the distance times , the component of the force perpendicular to ; the parallel component points straight at the axis and produces no rotation.   Zero Torque   By , if is parallel to then : a force directed straight at (or away from) the axis produces no rotation. This is why you cannot open a door by pushing toward its hinge.     Biceps torque   The biceps muscle exerts a vertical force of N on the lower arm, attached at a point cm from the elbow joint (the axis of rotation). Calculate the torque about the elbow when    the forearm is horizontal, and  the forearm makes a angle below the horizontal.     The biceps exerts a 700 N force on the forearm: (a) forearm horizontal, with the muscle attached 5.0 cm from the elbow axis; (b) forearm at 30 below horizontal, with lever arm .    Side-by-side diagrams of an arm. In (a), the forearm is horizontal and a 700 N biceps force acts 5.0 cm from the elbow axis. In (b), the forearm is angled 30 degrees below horizontal, making a 60 degree angle with the vertical, with lever arm R.      Solution.      Blank box in four rows, for the force vector, for the position vector and torque with the forearm horizontal, for the same with the forearm thirty degrees below horizontal, and for the comparison of the two.     The torque of the biceps force about the elbow. When the forearm drops below the horizontal, the angle between and becomes and the lever arm shortens.      "
},
{
  "id": "subsec-skel-torque-3",
  "level": "2",
  "url": "subsec-skel-torque.html#subsec-skel-torque-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "torque "
},
{
  "id": "def-skel-torque",
  "level": "2",
  "url": "subsec-skel-torque.html#def-skel-torque",
  "type": "Definition",
  "number": "3.4.17",
  "title": "Torque.",
  "body": " Torque   Suppose a force is applied at a point whose position vector relative to the axis of rotation is . The torque produced by is the vector    "
},
{
  "id": "fig-skel-int-torque",
  "level": "2",
  "url": "subsec-skel-torque.html#fig-skel-int-torque",
  "type": "Figure",
  "number": "3.4.18",
  "title": "",
  "body": " Interactive view of . The force is applied at the head of , and the torque points along the axis of rotation.   "
},
{
  "id": "fig-skel-torque-two-groupings",
  "level": "2",
  "url": "subsec-skel-torque.html#fig-skel-torque-two-groupings",
  "type": "Figure",
  "number": "3.4.19",
  "title": "",
  "body": " The two groupings of . In both pictures the axis of rotation passes through , perpendicular to the page, the force is applied at , and is the angle between and ; the two products are equal because each is .    Force times lever arm: .           \\theta      O  P   \\overrightarrow{r}    \\overrightarrow{F}    r_\\perp    r_\\perp = \\|\\overrightarrow{r}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = r_\\perp\\|\\overrightarrow{F}\\|                   Distance times perpendicular force: .            \\theta     O  P   \\overrightarrow{r}    \\overrightarrow{F}    F_\\perp    F_\\parallel    F_\\parallel \\text{ produces no rotation}    F_\\perp = \\|\\overrightarrow{F}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = \\|\\overrightarrow{r}\\|F_\\perp                   "
},
{
  "id": "subsec-skel-torque-10",
  "level": "2",
  "url": "subsec-skel-torque.html#subsec-skel-torque-10",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "lever arm "
},
{
  "id": "fact-skel-zero-torque",
  "level": "2",
  "url": "subsec-skel-torque.html#fact-skel-zero-torque",
  "type": "Fact",
  "number": "3.4.20",
  "title": "Zero Torque.",
  "body": " Zero Torque   By , if is parallel to then : a force directed straight at (or away from) the axis produces no rotation. This is why you cannot open a door by pushing toward its hinge.   "
},
{
  "id": "ex-skel-biceps-torque",
  "level": "2",
  "url": "subsec-skel-torque.html#ex-skel-biceps-torque",
  "type": "Example",
  "number": "3.4.21",
  "title": "Biceps torque.",
  "body": " Biceps torque   The biceps muscle exerts a vertical force of N on the lower arm, attached at a point cm from the elbow joint (the axis of rotation). Calculate the torque about the elbow when    the forearm is horizontal, and  the forearm makes a angle below the horizontal.     The biceps exerts a 700 N force on the forearm: (a) forearm horizontal, with the muscle attached 5.0 cm from the elbow axis; (b) forearm at 30 below horizontal, with lever arm .    Side-by-side diagrams of an arm. In (a), the forearm is horizontal and a 700 N biceps force acts 5.0 cm from the elbow axis. In (b), the forearm is angled 30 degrees below horizontal, making a 60 degree angle with the vertical, with lever arm R.      Solution.      Blank box in four rows, for the force vector, for the position vector and torque with the forearm horizontal, for the same with the forearm thirty degrees below horizontal, and for the comparison of the two.     The torque of the biceps force about the elbow. When the forearm drops below the horizontal, the angle between and becomes and the lever arm shortens.     "
},
{
  "id": "subsec-skel-circular-motion",
  "level": "1",
  "url": "subsec-skel-circular-motion.html",
  "type": "Subsection",
  "number": "3.4.5",
  "title": "*Application: Circular Motion: Velocity and Angular Velocity",
  "body": " *Application: Circular Motion: Velocity and Angular Velocity    Starred section. This one is for the interested reader. It will not be examined.  A second physical application of the cross product describes the motion of an object travelling in a circle: a rider on a circular track, a ball whirled on a string, a point on a spinning wheel, or the moon on its (nearly circular) orbit. In each case the object turns about a fixed centre, and the natural way to keep track of where it is at time is not by its coordinates and but by the single angle it has swung through. Our goal is to study how the velocity and the rate of change of that angle are related.    A Frame that Turns with the Particle  Let an object move on a circle of radius centred at the origin of the -plane, and let be the angle its position makes with the positive -axis at time , as in . At the point where the particle sits we attach two unit vectors:    , pointing radially outward, away from the centre, and     , perpendicular to and tangent to the circle, pointing in the direction of increasing .      The moving frame at the point : points radially outward and is tangent to the circle. The fixed vectors and are drawn at for comparison; unlike and , they do not turn as the particle moves.    A circle of radius r centred at the origin. A particle sits at a point P on the circle, its position vector making an angle theta of t with the positive x-axis. At P the unit vector r hat points radially outward along the position vector, and the unit vector theta hat is perpendicular to it, tangent to the circle in the counterclockwise direction. The fixed unit vectors i and j are also drawn at P for comparison.              \\theta(t)    P  r   \\hat r(t)    \\hat\\theta(t)   \\hat{\\imath}  \\hat{\\jmath}  +x  +y                Read the components of the moving frame off , and write down the position vector. ( makes the angle with the -axis, and is a quarter turn counterclockwise from it. Then check that , , is right-handed by computing with ; a Pythagorean identity finishes it.)     Blank box in three rows, for the components of the radial unit vector, for the components of the tangential unit vector, and for the position vector together with the cross product that checks the frame is right-handed.     The Moving Frame      The pair , is fixed once and for all, while the pair , rides along with the particle and turns as it goes; this is exactly what makes the second pair convenient.    The Velocity in Circular Motion  Because the particle moves, the angle depends on , and so do the two moving unit vectors. Differentiate the frame, and then the position.     Blank box in four rows, for the derivative of the radial unit vector, for the derivative of the tangential unit vector, for the velocity, and for the explanation that the velocity is purely tangential.     Velocity in Circular Motion   whose -component is called the tangential component of the velocity . It is positive when the particle turns counterclockwise and negative when it turns clockwise.    Angular Speed   The angular speed of the particle is the magnitude of the rate of change of its angle, measured in radians per second. By , the speed of the particle and its angular speed are related by     It is worth seeing where comes from geometrically, without any differentiation of unit vectors. shows the particle moving from to through a small angle . Recover from that picture.     Blank box in three rows, for the exact chord length, for the limit that produces the speed, and for the limiting direction of the chord.     The displacement is the chord subtending the angle . For small the chord is nearly the arc, , and its direction approaches that of the tangent line, along which points.    Two position vectors of equal length r are drawn from the centre of a dashed circle, separated by a small angle delta theta. The chord delta r joins the tip of the first to the tip of the second. A dashed tangent line touches the circle at the first point, and the velocity arrow at that point lies along it.            \\Delta\\theta      \\overrightarrow{r}(t)    \\overrightarrow{r}(t+\\Delta t)    \\Delta\\overrightarrow{r}    \\overrightarrow{v}(t)    \\text{tangent line}     \\|\\Delta\\overrightarrow{r}\\| = 2r\\sin\\tfrac{\\Delta\\theta}{2} \\approx r\\,\\Delta\\theta                    Angular Velocity as a Vector  So far the rate of turning has been a number, . But a rotation has a direction as well as a rate: the plane of the circle can be tilted any which way, and the particle can go around it either way. Both pieces of information can be carried by a single vector, provided we point it along the axis of rotation rather than along the motion.   Angular Velocity Vector   For an object moving in a circle in the -plane about the origin, the angular velocity vector is directed along the axis of rotation. Its SI units are , and the angular speed of is its magnitude, .    The sign of records which way the object goes around, and the right-hand rule turns that sign into a direction in space: curl the fingers of your right hand in the direction of the motion and your thumb points along . The two cases are shown in .   The angular velocity vector points along the axis of rotation, in the direction given by the right-hand rule: up the -axis for counterclockwise motion (left), down it for clockwise motion (right). Note that is not tangent to the orbit the velocity is.    Two panels showing a particle on a circular orbit in the horizontal plane, drawn in an oblique view with the z-axis vertical. In the left panel the particle circulates counterclockwise as seen from above and the angular velocity vector points up along the positive z-direction. In the right panel the particle circulates clockwise and the angular velocity vector points down along the negative z-direction. In both panels the velocity is tangent to the orbit.     orbA(t) = (2.2*cos(t), 0.75*sin(t))  orbB(t) = (7.4 + 2.2*cos(t), 0.75*sin(t))             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} > 0    \\text{counterclockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } +\\hat{k}             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} < 0    \\text{clockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } -\\hat{k}                      Velocity as a Cross Product  We now have two vectors attached to the motion: the angular velocity , along the axis, and the position , in the plane of the circle. The velocity is perpendicular to both, which is precisely the job of the cross product.   Velocity and Angular Velocity   For an object in circular motion about the origin,     Verify .     Blank box in two rows, one for the cross product of k hat with r hat and one for the verification that omega cross r is the velocity.    The geometry of the cross product delivers all three features of the velocity at once. Fill them in from , with no computation.     Blank box in three labelled rows, for the magnitude, the direction, and the sense of the velocity read off the cross product.    There is a bonus. A piece of running along the axis is parallel to and so contributes nothing to the cross product, since . Consequently remains true when is measured from any point on the axis of rotation, not just from the centre of the circle.   The velocity of a particle in circular motion is . Because and are perpendicular, the speed is , and the right-hand rule places tangent to the orbit in the direction of travel.    A circular orbit in the horizontal plane drawn in an oblique view, with the z-axis vertical. The angular velocity vector points straight up along the z-axis from the centre O. The position vector runs from O out to the particle on the orbit, and the velocity vector at the particle is tangent to the orbit, equal to the cross product of the angular velocity with the position vector.     orb(t) = (2.6*cos(t), 0.9*sin(t))            \\overrightarrow{\\omega} = \\dfrac{d\\theta}{dt}\\,\\hat{k}   +z  O   \\overrightarrow{r} = r\\,\\hat r    \\overrightarrow{v} = \\overrightarrow{\\omega}\\times\\overrightarrow{r}                   Examples   Angular velocity from an angle function   A particle moves in a circle of radius centred at the origin of the -plane; at it is on the positive -axis. The angle it makes with the positive -axis is , where and are positive constants.    Find the angular velocity vector.  Find the velocity vector, in polar coordinates.  At what time is the angular velocity zero?   In which direction does the angular velocity point for , and for ?      Solution.      Blank box in five rows, for the rate of change of the angle, the angular velocity vector, the velocity vector, the time at which the angular velocity vanishes, and the direction before and after that time.       A turntable   A record turntable spins at revolutions per minute, counterclockwise when viewed from above. Take the axis of rotation to be the -axis, with the turntable lying in the -plane, distances in meters.    Find the angular velocity vector .   Find the velocity of the point of the record at , and its speed.      Solution.      Blank box in three rows, for the angular speed and angular velocity vector, for the velocity of the point, and for the speed together with its check.       A carousel   A carousel turns clockwise when viewed from above, making one complete turn every seconds. Taking the axis of rotation as the -axis, find the angular velocity vector, and the velocity of a horse located at meters.   Solution.      Blank box in three rows, for the angular speed and angular velocity vector, for the velocity of the horse, and for the check on its direction.       "
},
{
  "id": "fig-skel-polar-frame",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fig-skel-polar-frame",
  "type": "Figure",
  "number": "3.4.24",
  "title": "",
  "body": " The moving frame at the point : points radially outward and is tangent to the circle. The fixed vectors and are drawn at for comparison; unlike and , they do not turn as the particle moves.    A circle of radius r centred at the origin. A particle sits at a point P on the circle, its position vector making an angle theta of t with the positive x-axis. At P the unit vector r hat points radially outward along the position vector, and the unit vector theta hat is perpendicular to it, tangent to the circle in the counterclockwise direction. The fixed unit vectors i and j are also drawn at P for comparison.              \\theta(t)    P  r   \\hat r(t)    \\hat\\theta(t)   \\hat{\\imath}  \\hat{\\jmath}  +x  +y               "
},
{
  "id": "skel-summary-circular-velocity-2",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#skel-summary-circular-velocity-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangential component of the velocity "
},
{
  "id": "def-skel-angular-speed",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#def-skel-angular-speed",
  "type": "Definition",
  "number": "3.4.25",
  "title": "Angular Speed.",
  "body": " Angular Speed   The angular speed of the particle is the magnitude of the rate of change of its angle, measured in radians per second. By , the speed of the particle and its angular speed are related by    "
},
{
  "id": "fig-skel-circular-chord",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fig-skel-circular-chord",
  "type": "Figure",
  "number": "3.4.26",
  "title": "",
  "body": " The displacement is the chord subtending the angle . For small the chord is nearly the arc, , and its direction approaches that of the tangent line, along which points.    Two position vectors of equal length r are drawn from the centre of a dashed circle, separated by a small angle delta theta. The chord delta r joins the tip of the first to the tip of the second. A dashed tangent line touches the circle at the first point, and the velocity arrow at that point lies along it.            \\Delta\\theta      \\overrightarrow{r}(t)    \\overrightarrow{r}(t+\\Delta t)    \\Delta\\overrightarrow{r}    \\overrightarrow{v}(t)    \\text{tangent line}     \\|\\Delta\\overrightarrow{r}\\| = 2r\\sin\\tfrac{\\Delta\\theta}{2} \\approx r\\,\\Delta\\theta                 "
},
{
  "id": "def-skel-angular-velocity",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#def-skel-angular-velocity",
  "type": "Definition",
  "number": "3.4.27",
  "title": "Angular Velocity Vector.",
  "body": " Angular Velocity Vector   For an object moving in a circle in the -plane about the origin, the angular velocity vector is directed along the axis of rotation. Its SI units are , and the angular speed of is its magnitude, .   "
},
{
  "id": "fig-skel-angular-velocity-sign",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fig-skel-angular-velocity-sign",
  "type": "Figure",
  "number": "3.4.28",
  "title": "",
  "body": " The angular velocity vector points along the axis of rotation, in the direction given by the right-hand rule: up the -axis for counterclockwise motion (left), down it for clockwise motion (right). Note that is not tangent to the orbit the velocity is.    Two panels showing a particle on a circular orbit in the horizontal plane, drawn in an oblique view with the z-axis vertical. In the left panel the particle circulates counterclockwise as seen from above and the angular velocity vector points up along the positive z-direction. In the right panel the particle circulates clockwise and the angular velocity vector points down along the negative z-direction. In both panels the velocity is tangent to the orbit.     orbA(t) = (2.2*cos(t), 0.75*sin(t))  orbB(t) = (7.4 + 2.2*cos(t), 0.75*sin(t))             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} > 0    \\text{counterclockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } +\\hat{k}             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} < 0    \\text{clockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } -\\hat{k}                   "
},
{
  "id": "fact-skel-velocity-cross-product",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fact-skel-velocity-cross-product",
  "type": "Fact",
  "number": "3.4.29",
  "title": "Velocity and Angular Velocity.",
  "body": " Velocity and Angular Velocity   For an object in circular motion about the origin,    "
},
{
  "id": "fig-skel-omega-cross-r",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fig-skel-omega-cross-r",
  "type": "Figure",
  "number": "3.4.30",
  "title": "",
  "body": " The velocity of a particle in circular motion is . Because and are perpendicular, the speed is , and the right-hand rule places tangent to the orbit in the direction of travel.    A circular orbit in the horizontal plane drawn in an oblique view, with the z-axis vertical. The angular velocity vector points straight up along the z-axis from the centre O. The position vector runs from O out to the particle on the orbit, and the velocity vector at the particle is tangent to the orbit, equal to the cross product of the angular velocity with the position vector.     orb(t) = (2.6*cos(t), 0.9*sin(t))            \\overrightarrow{\\omega} = \\dfrac{d\\theta}{dt}\\,\\hat{k}   +z  O   \\overrightarrow{r} = r\\,\\hat r    \\overrightarrow{v} = \\overrightarrow{\\omega}\\times\\overrightarrow{r}                "
},
{
  "id": "ex-skel-angular-velocity",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#ex-skel-angular-velocity",
  "type": "Example",
  "number": "3.4.31",
  "title": "Angular velocity from an angle function.",
  "body": " Angular velocity from an angle function   A particle moves in a circle of radius centred at the origin of the -plane; at it is on the positive -axis. The angle it makes with the positive -axis is , where and are positive constants.    Find the angular velocity vector.  Find the velocity vector, in polar coordinates.  At what time is the angular velocity zero?   In which direction does the angular velocity point for , and for ?      Solution.      Blank box in five rows, for the rate of change of the angle, the angular velocity vector, the velocity vector, the time at which the angular velocity vanishes, and the direction before and after that time.     "
},
{
  "id": "ex-skel-turntable",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#ex-skel-turntable",
  "type": "Example",
  "number": "3.4.32",
  "title": "A turntable.",
  "body": " A turntable   A record turntable spins at revolutions per minute, counterclockwise when viewed from above. Take the axis of rotation to be the -axis, with the turntable lying in the -plane, distances in meters.    Find the angular velocity vector .   Find the velocity of the point of the record at , and its speed.      Solution.      Blank box in three rows, for the angular speed and angular velocity vector, for the velocity of the point, and for the speed together with its check.     "
},
{
  "id": "skel-exercise-carousel-velocity",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#skel-exercise-carousel-velocity",
  "type": "Checkpoint",
  "number": "3.4.33",
  "title": "A carousel.",
  "body": " A carousel   A carousel turns clockwise when viewed from above, making one complete turn every seconds. Taking the axis of rotation as the -axis, find the angular velocity vector, and the velocity of a horse located at meters.   Solution.      Blank box in three rows, for the angular speed and angular velocity vector, for the velocity of the horse, and for the check on its direction.     "
},
{
  "id": "subsec-skel-parametric-equations",
  "level": "1",
  "url": "subsec-skel-parametric-equations.html",
  "type": "Subsection",
  "number": "3.5.1",
  "title": "Parametric Equations",
  "body": " Parametric Equations  Imagine that you would like to describe the motion of an object whose motion is confined to a plane. If you know how its Cartesian coordinates, and , change as time passes, you will be able to draw a curve that represents the trajectory of its motion, as shown in . Mathematically, we will need two equations to demonstrate how the - and -coordinates evolve in time , which are known as the parametric equations .   Parametric Equations   If and are given as functions of a third variable , called a parameter , by then the points trace out a curve in the plane, called a parametric curve . The equations and are the parametric equations of the curve.     A point moves in the plane. As time passes, its coordinates and change, and the point traces out the trajectory of the motion.     The trajectory of a moving point whose coordinates are given by the parametric equations , .     f(t)=(0.62*t*cos(t), 0.62*t*sin(t))        (x,y)=(f(t),\\,g(t))                 As an example, consider and . Fill in , plot the seven points on the grid below, and join them.   Points on the curve ,                    Empty coordinate grid running from negative four to four horizontally and negative one to ten vertically, for plotting the seven points from the table and joining them.     Blank box in two rows, one for eliminating the parameter and one for naming the curve and the direction in which it is traced.     The parametric curve , : the points from the table appear first, and then the moving point traces out the parabola in the direction of increasing . Use it to check your sketch.    As our second example, consider the equation of the circle centered at with unit radius,   Here, we would like to parametrize and in terms of a single parameter , as in , in such a way that by varying the value of we can reconstruct the circle . Find such a pair.     Blank box in two rows, one for the trigonometric identity and the resulting parametrization and one for the interval of the parameter and the verification.     The Unit Circle       Parametrizing the unit circle: as increases from to , the point travels counterclockwise around the circle, passing through the marked points at , , , and .     Parametrizing the unit circle by , , . A generic point of the circle corresponds to the parameter value .     c(t)=(cos(t), sin(t))            t=0    t=\\frac{\\pi}{2}    t=\\pi    t=\\frac{3\\pi}{2}    (x,y)=(\\cos(t_0),\\,\\sin(t_0))    t_0                      Question   Can you think of another way to write a parametric form of the circle ?     Blank workspace for a second parametrization of the unit circle.      "
},
{
  "id": "subsec-skel-parametric-equations-2",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#subsec-skel-parametric-equations-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "parametric equations "
},
{
  "id": "def-skel-parametric-equations",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#def-skel-parametric-equations",
  "type": "Definition",
  "number": "3.5.1",
  "title": "Parametric Equations.",
  "body": " Parametric Equations   If and are given as functions of a third variable , called a parameter , by then the points trace out a curve in the plane, called a parametric curve . The equations and are the parametric equations of the curve.   "
},
{
  "id": "fig-skel-parametric-motion-video",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-parametric-motion-video",
  "type": "Figure",
  "number": "3.5.2",
  "title": "",
  "body": " A point moves in the plane. As time passes, its coordinates and change, and the point traces out the trajectory of the motion.   "
},
{
  "id": "fig-skel-parametric-motion",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-parametric-motion",
  "type": "Figure",
  "number": "3.5.3",
  "title": "",
  "body": " The trajectory of a moving point whose coordinates are given by the parametric equations , .     f(t)=(0.62*t*cos(t), 0.62*t*sin(t))        (x,y)=(f(t),\\,g(t))                "
},
{
  "id": "table-skel-parabola-points",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#table-skel-parabola-points",
  "type": "Table",
  "number": "3.5.4",
  "title": "Points on the curve <span class=\"process-math\">\\(x=t\\text{,}\\)<\/span> <span class=\"process-math\">\\(y=t^2\\)<\/span>",
  "body": " Points on the curve ,                "
},
{
  "id": "fig-skel-parabola-param-video",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-parabola-param-video",
  "type": "Figure",
  "number": "3.5.5",
  "title": "",
  "body": " The parametric curve , : the points from the table appear first, and then the moving point traces out the parabola in the direction of increasing . Use it to check your sketch.   "
},
{
  "id": "fig-skel-unit-circle-param-video",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-unit-circle-param-video",
  "type": "Figure",
  "number": "3.5.6",
  "title": "",
  "body": " Parametrizing the unit circle: as increases from to , the point travels counterclockwise around the circle, passing through the marked points at , , , and .   "
},
{
  "id": "fig-skel-unit-circle-param",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-unit-circle-param",
  "type": "Figure",
  "number": "3.5.7",
  "title": "",
  "body": " Parametrizing the unit circle by , , . A generic point of the circle corresponds to the parameter value .     c(t)=(cos(t), sin(t))            t=0    t=\\frac{\\pi}{2}    t=\\pi    t=\\frac{3\\pi}{2}    (x,y)=(\\cos(t_0),\\,\\sin(t_0))    t_0                    "
},
{
  "id": "skel-question-another-parametrization",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#skel-question-another-parametrization",
  "type": "Checkpoint",
  "number": "3.5.8",
  "title": "Question.",
  "body": " Question   Can you think of another way to write a parametric form of the circle ?     Blank workspace for a second parametrization of the unit circle.     "
},
{
  "id": "subsec-skel-parametrizing-examples",
  "level": "1",
  "url": "subsec-skel-parametrizing-examples.html",
  "type": "Subsection",
  "number": "3.5.2",
  "title": "Some Examples of Parametrizing Curves",
  "body": " Some Examples of Parametrizing Curves   Parametrizing Curves   Find the parametric equations corresponding to the following curves.    The line segment connecting the two points and .  The ellipse .  The circle of radius centered at .     Solution.      Blank box in three labelled rows, one for each of the three parametrizations together with its verification.    Now sketch the three curves on the grids below, marking the point reached at and the direction of increasing on each.     Empty coordinate grid for part A, for sketching the segment from zero comma one to one comma zero.     Empty coordinate grid for part B, running from negative three to three horizontally and negative four to four vertically, for sketching the ellipse.     Empty coordinate grid for part C, running from negative one to five horizontally and negative two and a half to two and a half vertically, for sketching the shifted circle.      The three videos below trace the curves out. Use them to check your sketches and, in particular, the directions you marked.   Part A: the line segment from to .     Part B: the ellipse , traced counterclockwise, with the points at , , , and marked.     Part C: the circle of radius centered at .    "
},
{
  "id": "ex-skel-parametrizing-curves",
  "level": "2",
  "url": "subsec-skel-parametrizing-examples.html#ex-skel-parametrizing-curves",
  "type": "Example",
  "number": "3.5.9",
  "title": "Parametrizing Curves.",
  "body": " Parametrizing Curves   Find the parametric equations corresponding to the following curves.    The line segment connecting the two points and .  The ellipse .  The circle of radius centered at .     Solution.      Blank box in three labelled rows, one for each of the three parametrizations together with its verification.    Now sketch the three curves on the grids below, marking the point reached at and the direction of increasing on each.     Empty coordinate grid for part A, for sketching the segment from zero comma one to one comma zero.     Empty coordinate grid for part B, running from negative three to three horizontally and negative four to four vertically, for sketching the ellipse.     Empty coordinate grid for part C, running from negative one to five horizontally and negative two and a half to two and a half vertically, for sketching the shifted circle.     "
},
{
  "id": "fig-skel-segment-param-video",
  "level": "2",
  "url": "subsec-skel-parametrizing-examples.html#fig-skel-segment-param-video",
  "type": "Figure",
  "number": "3.5.10",
  "title": "",
  "body": " Part A: the line segment from to .   "
},
{
  "id": "fig-skel-ellipse-param-video",
  "level": "2",
  "url": "subsec-skel-parametrizing-examples.html#fig-skel-ellipse-param-video",
  "type": "Figure",
  "number": "3.5.11",
  "title": "",
  "body": " Part B: the ellipse , traced counterclockwise, with the points at , , , and marked.   "
},
{
  "id": "fig-skel-shifted-circle-param-video",
  "level": "2",
  "url": "subsec-skel-parametrizing-examples.html#fig-skel-shifted-circle-param-video",
  "type": "Figure",
  "number": "3.5.12",
  "title": "",
  "body": " Part C: the circle of radius centered at .   "
},
{
  "id": "subsec-skel-projectile-motion",
  "level": "1",
  "url": "subsec-skel-projectile-motion.html",
  "type": "Subsection",
  "number": "3.5.3",
  "title": "*Projectile Motion",
  "body": " *Projectile Motion   Starred section. This one is for the interested reader. It will not be examined.  A type of parametric equation you may have already seen is the equation of motion for a projectile. Here the parameter is time, and gives the position of the projectile at time .  Recall two basic facts about motion in one dimension from your introductory physics course. For motion along a straight line at constant speed , the position is For motion with uniform acceleration , the position is   Now consider an object moving under the influence of gravity alone, ignoring air resistance. Write down its equations of motion.     Blank box in three rows, for the components of the initial velocity, for the horizontal equation of motion, and for the vertical equation of motion.     Equations of Motion for a Projectile   where is the initial speed, is the launch angle, and is the acceleration due to gravity.   Now eliminate the parameter to find the trajectory.     Blank box in three rows, for the time solved from the horizontal equation, for the substitution that gives y in terms of x, and for the name of the resulting curve.    Differentiating the equations of motion gives the velocity of the projectile. Write down its two components, and use them to say what happens at the apex.     Blank box in three rows, for the two velocity components, for the reason the horizontal component is constant, and for what happens at the apex.     The velocity of a projectile at five instants along its parabolic path. The horizontal component stays constant while the vertical component changes under the constant downward acceleration ; at the apex the vertical component is zero.     f(x) = 0.14*x*(10 - x)    0      \\overrightarrow{a} = \\overrightarrow{g} = -g\\hat{\\jmath}        \\theta  \\overrightarrow{v}_0  \\overrightarrow{v}_{x0}  \\overrightarrow{v}_{y0}      \\overrightarrow{v}  \\overrightarrow{v}_x  \\overrightarrow{v}_y    \\overrightarrow{v}   \\overrightarrow{v}_y = 0 \\text{ at this point}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}                              A projectile launched from the origin traces out its parabolic trajectory. The horizontal velocity component is constant, while the vertical component shrinks to zero at the apex and then grows in the downward direction as the projectile falls.     Projectiles on an Inclined Plane   A particle is launched from a point on an inclined plane and travels in the vertical plane that contains the line of greatest slope through . The plane makes an angle with the horizontal, and the particle leaves with initial speed at an elevation to the horizontal. Taking the origin at with horizontal and vertical axes and neglecting air resistance, the trajectory is the projectile parabola Let be the point where the particle meets the plane again, and let be the range measured along the plane , so that . Work through the tasks below to find the range on the plane, the maximum range for a given , and the time of flight, and then to read off the corresponding results when the particle is fired down the plane.   A particle projected up the plane with speed at elevation , striking the incline (angle ) at after travelling a range along the slope.     f(x) = 1.2*x - 0.1*x^2         \\beta  \\theta    O  P  M  v_0  R  R\\sin\\beta  R\\cos\\beta  \\text{inclined plane}                        Since lies on the trajectory, substitute these coordinates into the parabola and cancel a factor of to show that      Blank workspace for substituting the coordinates of P into the trajectory and cancelling the factor of R.        Rearrange the relation from the previous task to isolate , and use to obtain the range up the plane       Blank box in two rows, one for collecting the term containing R and one for solving for R.        Using the identity , rewrite the range as For a fixed launch speed , deduce the elevation that maximizes , and show that the maximum range up the plane is      Blank box in three rows, for the rewritten range, for the elevation that maximizes it, and for the maximum range itself.      With , , and held constant, only varies, and it is largest when it equals . Afterwards use .      The horizontal distance to the foot of is covered at the constant horizontal speed . Using , show that the time of flight is      Blank workspace for deriving the time of flight from the horizontal distance and speed.        When the particle is projected down the plane, the geometry is the same with replaced by . Write down the range, maximum range, and time of flight down the inclined plane.     Blank box in four rows, for the range down the plane, the maximum range down the plane, the time of flight down the plane, and a comparison with the results up the plane.       The maximum range up the plane occurs when . Rearrange that condition into the form , and interpret each side geometrically: one is the angle the launch direction makes above the incline , the other the angle it makes below the vertical . What does their being equal say about the direction of projection for maximum range?     Blank workspace for interpreting the condition for maximum range up the inclined plane.      "
},
{
  "id": "fig-skel-projectile-velocity",
  "level": "2",
  "url": "subsec-skel-projectile-motion.html#fig-skel-projectile-velocity",
  "type": "Figure",
  "number": "3.5.13",
  "title": "",
  "body": " The velocity of a projectile at five instants along its parabolic path. The horizontal component stays constant while the vertical component changes under the constant downward acceleration ; at the apex the vertical component is zero.     f(x) = 0.14*x*(10 - x)    0      \\overrightarrow{a} = \\overrightarrow{g} = -g\\hat{\\jmath}        \\theta  \\overrightarrow{v}_0  \\overrightarrow{v}_{x0}  \\overrightarrow{v}_{y0}      \\overrightarrow{v}  \\overrightarrow{v}_x  \\overrightarrow{v}_y    \\overrightarrow{v}   \\overrightarrow{v}_y = 0 \\text{ at this point}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}                            "
},
{
  "id": "fig-skel-projectile-motion-video",
  "level": "2",
  "url": "subsec-skel-projectile-motion.html#fig-skel-projectile-motion-video",
  "type": "Figure",
  "number": "3.5.14",
  "title": "",
  "body": " A projectile launched from the origin traces out its parabolic trajectory. The horizontal velocity component is constant, while the vertical component shrinks to zero at the apex and then grows in the downward direction as the projectile falls.   "
},
{
  "id": "activity-skel-projectile-incline",
  "level": "2",
  "url": "subsec-skel-projectile-motion.html#activity-skel-projectile-incline",
  "type": "Activity",
  "number": "3.5.3.1",
  "title": "Projectiles on an Inclined Plane.",
  "body": " Projectiles on an Inclined Plane   A particle is launched from a point on an inclined plane and travels in the vertical plane that contains the line of greatest slope through . The plane makes an angle with the horizontal, and the particle leaves with initial speed at an elevation to the horizontal. Taking the origin at with horizontal and vertical axes and neglecting air resistance, the trajectory is the projectile parabola Let be the point where the particle meets the plane again, and let be the range measured along the plane , so that . Work through the tasks below to find the range on the plane, the maximum range for a given , and the time of flight, and then to read off the corresponding results when the particle is fired down the plane.   A particle projected up the plane with speed at elevation , striking the incline (angle ) at after travelling a range along the slope.     f(x) = 1.2*x - 0.1*x^2         \\beta  \\theta    O  P  M  v_0  R  R\\sin\\beta  R\\cos\\beta  \\text{inclined plane}                        Since lies on the trajectory, substitute these coordinates into the parabola and cancel a factor of to show that      Blank workspace for substituting the coordinates of P into the trajectory and cancelling the factor of R.        Rearrange the relation from the previous task to isolate , and use to obtain the range up the plane       Blank box in two rows, one for collecting the term containing R and one for solving for R.        Using the identity , rewrite the range as For a fixed launch speed , deduce the elevation that maximizes , and show that the maximum range up the plane is      Blank box in three rows, for the rewritten range, for the elevation that maximizes it, and for the maximum range itself.      With , , and held constant, only varies, and it is largest when it equals . Afterwards use .      The horizontal distance to the foot of is covered at the constant horizontal speed . Using , show that the time of flight is      Blank workspace for deriving the time of flight from the horizontal distance and speed.        When the particle is projected down the plane, the geometry is the same with replaced by . Write down the range, maximum range, and time of flight down the inclined plane.     Blank box in four rows, for the range down the plane, the maximum range down the plane, the time of flight down the plane, and a comparison with the results up the plane.       The maximum range up the plane occurs when . Rearrange that condition into the form , and interpret each side geometrically: one is the angle the launch direction makes above the incline , the other the angle it makes below the vertical . What does their being equal say about the direction of projection for maximum range?     Blank workspace for interpreting the condition for maximum range up the inclined plane.     "
},
{
  "id": "subsec-skel-intersection-collision",
  "level": "1",
  "url": "subsec-skel-intersection-collision.html",
  "type": "Subsection",
  "number": "3.5.4",
  "title": "*Intersection Points versus Collision Points",
  "body": " *Intersection Points versus Collision Points   Starred section. This one is for the interested reader. It will not be examined.  A parametrization carries more information than the curve it traces: it also records when the moving point visits each place on the curve. Because of this, there are two different questions we can ask about two parametric curves thought of as the trajectories of two particles.   Intersection Points and Collision Points   A point is an intersection point of the two curves if lies on both curves; that is, if there are parameter values and , not necessarily equal , with   A point is a collision point of the two particles if both particles are at at the same time; that is, if there is a single value of with     An intersection point is a statement about the two paths : they cross, like two roads on a map. A collision point is a statement about the two motions : the cars are at the crossroads at the same instant.  Say how the two definitions differ when you set up the equations, and how they are related.     Blank box in three rows, for the equations that give intersection points, for the equations that give collision points, and for the implication between the two.    In the next two examples the two paths are always the same: the parabola and the line , which meet at the two points and . Only the schedule of the second particle will change.   The paths cross, but the particles never meet   Two particles move in the plane with position vectors Find all intersection points of their paths, and all collision points of the particles.   Solution.      Blank box in three rows, for the two paths after eliminating the parameter, for the collision equations, and for the times at which each particle reaches each crossing.       The particles and move simultaneously. Their paths cross at and , but the clock shows that the two particles are never at either crossing at the same time.     The parabola and the line intersect at and . At each of these points the two particles arrive at different times, so neither point is a collision point.    The parabola and the line drawn on the same axes, crossing at the points and .     r1(t) = (t, t^2)  r2(t) = (-t, 2 - t)       C_1    C_2      (-1,1)       (2,4)                    The same paths, a different schedule now they collide   Keep the first particle, but re-schedule the second one: Find the intersection points of the paths and the collision points of the particles.   Solution.      Blank box in three rows, for the paths, for the collision computation, and for what happens at the other crossing.     Empty coordinate grid running from negative four to four horizontally and negative two to six vertically, for drawing the parabola and the line and marking the collision point.       With the second particle follows the same line as before, but on a different schedule. Use it to check which crossing is the collision, and when it happens.     Every Collision Is an Intersection, but Not Conversely  If two particles collide at , then certainly lies on both paths, so every collision point is an intersection point. The converse fails: the paths may cross at a point that the two particles visit at different times. Changing the parametrization of a curve does not move the curve, but it can create or destroy collisions.     Keep . Find a parametrization of the line for which the two particles collide at both intersection points.     Blank box in two rows, one for the new parametrization of the line and one for the collision equations it produces.      Try to arrange that the second particle has the same -coordinate as the first one at every time .    "
},
{
  "id": "def-skel-intersection-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#def-skel-intersection-collision",
  "type": "Definition",
  "number": "3.5.16",
  "title": "Intersection Points and Collision Points.",
  "body": " Intersection Points and Collision Points   A point is an intersection point of the two curves if lies on both curves; that is, if there are parameter values and , not necessarily equal , with   A point is a collision point of the two particles if both particles are at at the same time; that is, if there is a single value of with    "
},
{
  "id": "ex-skel-no-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#ex-skel-no-collision",
  "type": "Example",
  "number": "3.5.17",
  "title": "The paths cross, but the particles never meet.",
  "body": " The paths cross, but the particles never meet   Two particles move in the plane with position vectors Find all intersection points of their paths, and all collision points of the particles.   Solution.      Blank box in three rows, for the two paths after eliminating the parameter, for the collision equations, and for the times at which each particle reaches each crossing.     "
},
{
  "id": "fig-skel-no-collision-video",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#fig-skel-no-collision-video",
  "type": "Figure",
  "number": "3.5.18",
  "title": "",
  "body": " The particles and move simultaneously. Their paths cross at and , but the clock shows that the two particles are never at either crossing at the same time.   "
},
{
  "id": "fig-skel-no-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#fig-skel-no-collision",
  "type": "Figure",
  "number": "3.5.19",
  "title": "",
  "body": " The parabola and the line intersect at and . At each of these points the two particles arrive at different times, so neither point is a collision point.    The parabola and the line drawn on the same axes, crossing at the points and .     r1(t) = (t, t^2)  r2(t) = (-t, 2 - t)       C_1    C_2      (-1,1)       (2,4)                  "
},
{
  "id": "ex-skel-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#ex-skel-collision",
  "type": "Example",
  "number": "3.5.20",
  "title": "The same paths, a different schedule—now they collide.",
  "body": " The same paths, a different schedule now they collide   Keep the first particle, but re-schedule the second one: Find the intersection points of the paths and the collision points of the particles.   Solution.      Blank box in three rows, for the paths, for the collision computation, and for what happens at the other crossing.     Empty coordinate grid running from negative four to four horizontally and negative two to six vertically, for drawing the parabola and the line and marking the collision point.     "
},
{
  "id": "fig-skel-collision-video",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#fig-skel-collision-video",
  "type": "Figure",
  "number": "3.5.21",
  "title": "",
  "body": " With the second particle follows the same line as before, but on a different schedule. Use it to check which crossing is the collision, and when it happens.   "
},
{
  "id": "skel-insight-collision-vs-intersection",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#skel-insight-collision-vs-intersection",
  "type": "Insight",
  "number": "3.5.22",
  "title": "Every Collision Is an Intersection, but Not Conversely.",
  "body": " Every Collision Is an Intersection, but Not Conversely  If two particles collide at , then certainly lies on both paths, so every collision point is an intersection point. The converse fails: the paths may cross at a point that the two particles visit at different times. Changing the parametrization of a curve does not move the curve, but it can create or destroy collisions.  "
},
{
  "id": "skel-checkpoint-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#skel-checkpoint-collision",
  "type": "Checkpoint",
  "number": "3.5.23",
  "title": "",
  "body": "  Keep . Find a parametrization of the line for which the two particles collide at both intersection points.     Blank box in two rows, one for the new parametrization of the line and one for the collision equations it produces.      Try to arrange that the second particle has the same -coordinate as the first one at every time .   "
},
{
  "id": "subsec-skel-lines-vector-eq",
  "level": "1",
  "url": "subsec-skel-lines-vector-eq.html",
  "type": "Subsection",
  "number": "3.6.1",
  "title": "Vector Equation for a Line in Space",
  "body": " Vector Equation for a Line in Space  Consider a line that passes through the point and is parallel to the vector , as in . Write down the vector equation of that line.     Blank box in two rows, one for the displacement from P zero to P and one for the resulting vector equation of the line.     The line through parallel to . For any point on the line, the vector is parallel to .    A three dimensional coordinate system with a blue line passing through two labelled points. The point P zero equals x zero comma y zero comma z zero sits higher on the line, and the point P equals x comma y comma z sits lower. A magenta vector from P zero to P lies along the line, and a separate magenta vector v below the line points in the same direction, illustrating that the vector P zero P is parallel to v.       Vector Equation of a Line       lets you move and and slide the parameter to see the point travel along the line.    The line . Drag or to move the line, and change to move the point along it.     "
},
{
  "id": "fig-skel-lines-vector-eq",
  "level": "2",
  "url": "subsec-skel-lines-vector-eq.html#fig-skel-lines-vector-eq",
  "type": "Figure",
  "number": "3.6.1",
  "title": "",
  "body": " The line through parallel to . For any point on the line, the vector is parallel to .    A three dimensional coordinate system with a blue line passing through two labelled points. The point P zero equals x zero comma y zero comma z zero sits higher on the line, and the point P equals x comma y comma z sits lower. A magenta vector from P zero to P lies along the line, and a separate magenta vector v below the line points in the same direction, illustrating that the vector P zero P is parallel to v.     "
},
{
  "id": "fig-skel-lines-vector-eq-interactive",
  "level": "2",
  "url": "subsec-skel-lines-vector-eq.html#fig-skel-lines-vector-eq-interactive",
  "type": "Figure",
  "number": "3.6.2",
  "title": "",
  "body": " The line . Drag or to move the line, and change to move the point along it.   "
},
{
  "id": "subsec-skel-lines-parametric",
  "level": "1",
  "url": "subsec-skel-lines-parametric.html",
  "type": "Subsection",
  "number": "3.6.2",
  "title": "Parametric Equations for a Line",
  "body": " Parametric Equations for a Line  The vector equation can be interpreted as the following parametric equations, where :   When none of is zero, each parametric equation can be solved for ; equating the three expressions eliminates and gives the standard equations (also called the symmetric equations ) of the line: If one of the components of is zero, say , that coordinate stays constant along the line, and the standard equations are written as .   The line through two points   Find the vector equation, the parametric equations and the standard equations of the line that passes through the points and .   Solution.      Blank box in four rows, for the direction vector, for the vector equation of the line, for its parametric equations, and for its standard equations.     Empty three-dimensional coordinate axes, with the value two marked on the x axis and one on the y axis, for sketching the line through the two given points.      "
},
{
  "id": "subsec-skel-lines-parametric-3",
  "level": "2",
  "url": "subsec-skel-lines-parametric.html#subsec-skel-lines-parametric-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "standard equations symmetric equations "
},
{
  "id": "ex-skel-lines-two-points",
  "level": "2",
  "url": "subsec-skel-lines-parametric.html#ex-skel-lines-two-points",
  "type": "Example",
  "number": "3.6.3",
  "title": "The line through two points.",
  "body": " The line through two points   Find the vector equation, the parametric equations and the standard equations of the line that passes through the points and .   Solution.      Blank box in four rows, for the direction vector, for the vector equation of the line, for its parametric equations, and for its standard equations.     Empty three-dimensional coordinate axes, with the value two marked on the x axis and one on the y axis, for sketching the line through the two given points.     "
},
{
  "id": "subsec-skel-lines-distance",
  "level": "1",
  "url": "subsec-skel-lines-distance.html",
  "type": "Subsection",
  "number": "3.6.3",
  "title": "The Distance from a Point to a Line",
  "body": " The Distance from a Point to a Line  Our goal is to find the distance of the point from the line , as shown in . Derive a formula for it.     Blank box in two rows, one for the distance read off the right triangle and one for the same distance written with a cross product.     Distance from a Point to a Line       The distance of the point from the line is , where is any point on the line.              S    P    L    \\theta    \\|\\overrightarrow{PS}\\|\\left|\\sin\\theta\\right|    \\mathbf v                   Distance from a point to a line   Calculate the distance between the point and the line with the vector equation , .   Solution.      Blank box in three rows, for the direction vector together with a point on the line and the vector P S, for their cross product, and for the distance.      "
},
{
  "id": "fig-skel-lines-dist-line",
  "level": "2",
  "url": "subsec-skel-lines-distance.html#fig-skel-lines-dist-line",
  "type": "Figure",
  "number": "3.6.4",
  "title": "",
  "body": " The distance of the point from the line is , where is any point on the line.              S    P    L    \\theta    \\|\\overrightarrow{PS}\\|\\left|\\sin\\theta\\right|    \\mathbf v                 "
},
{
  "id": "ex-skel-lines-distance",
  "level": "2",
  "url": "subsec-skel-lines-distance.html#ex-skel-lines-distance",
  "type": "Example",
  "number": "3.6.5",
  "title": "Distance from a point to a line.",
  "body": " Distance from a point to a line   Calculate the distance between the point and the line with the vector equation , .   Solution.      Blank box in three rows, for the direction vector together with a point on the line and the vector P S, for their cross product, and for the distance.     "
},
{
  "id": "subsec-skel-planes-equation",
  "level": "1",
  "url": "subsec-skel-planes-equation.html",
  "type": "Subsection",
  "number": "3.6.4",
  "title": "Equation of a Plane in Space",
  "body": " Equation of a Plane in Space  Let us assume that we have computed the normal vector to a plane and that we have a point on the plane. A normal vector is perpendicular to the plane and hence perpendicular to any vector lying in it. Denoting an arbitrary point of the plane by , as in , this gives    The normal vector to a plane is perpendicular to all the vectors in the plane.    A parallelogram represents a plane seen in perspective. A red vector n points straight up from a point P zero on the plane, and a blue vector lies in the plane from P zero to another point P. A small right angle marker at P zero shows that the two vectors are perpendicular.      Turn into an equation in , , and .     Blank box in three rows, for the point-normal form of the equation of a plane, for its standard form, and for the value of the constant D.     Equation of a Plane   equivalently Notice that the coefficients of , , and in the standard form are the components of the normal vector.    Finding the equation of a plane   Find an equation of the plane through the point with normal vector . Find the intercepts and sketch the plane.   Solution.      Blank box in two rows, one for the equation of the plane and one for its three intercepts.     Empty three-dimensional coordinate axes with tick values marked, for sketching the part of the plane lying in the first octant.      "
},
{
  "id": "fig-skel-planes-normal",
  "level": "2",
  "url": "subsec-skel-planes-equation.html#fig-skel-planes-normal",
  "type": "Figure",
  "number": "3.6.6",
  "title": "",
  "body": " The normal vector to a plane is perpendicular to all the vectors in the plane.    A parallelogram represents a plane seen in perspective. A red vector n points straight up from a point P zero on the plane, and a blue vector lies in the plane from P zero to another point P. A small right angle marker at P zero shows that the two vectors are perpendicular.     "
},
{
  "id": "ex-skel-planes-equation",
  "level": "2",
  "url": "subsec-skel-planes-equation.html#ex-skel-planes-equation",
  "type": "Example",
  "number": "3.6.7",
  "title": "Finding the equation of a plane.",
  "body": " Finding the equation of a plane   Find an equation of the plane through the point with normal vector . Find the intercepts and sketch the plane.   Solution.      Blank box in two rows, one for the equation of the plane and one for its three intercepts.     Empty three-dimensional coordinate axes with tick values marked, for sketching the part of the plane lying in the first octant.     "
},
{
  "id": "subsec-skel-planes-intersection",
  "level": "1",
  "url": "subsec-skel-planes-intersection.html",
  "type": "Subsection",
  "number": "3.6.5",
  "title": "Lines of Intersection",
  "body": " Lines of Intersection  Suppose we would like to find the line of intersection of two planes with normal vectors and , as in . To write down the equation of we need a direction vector for it, and the two normal vectors are enough to produce one.  Explain why, and write down .     Blank box in three rows, for the relation of each normal vector to the line of intersection, for the direction vector itself, and for the condition under which it is nonzero.     Direction of the Line of Intersection       The direction vector of the line.    Two planes intersect inside a three dimensional box: a horizontal blue plane and a slanted pink plane, meeting at an oblique angle rather than a right angle. The line where the planes meet is drawn in black, with one point on it marked. No vectors are drawn.       The line of intersection of two planes   Find the parametric equations of the line of intersection of the two planes and .   Solution.      Blank box in four rows, for the two normal vectors, for their cross product, for a point common to both planes, and for the parametric equations of the line of intersection.      "
},
{
  "id": "fig-skel-planes-intersection",
  "level": "2",
  "url": "subsec-skel-planes-intersection.html#fig-skel-planes-intersection",
  "type": "Figure",
  "number": "3.6.8",
  "title": "",
  "body": " The direction vector of the line.    Two planes intersect inside a three dimensional box: a horizontal blue plane and a slanted pink plane, meeting at an oblique angle rather than a right angle. The line where the planes meet is drawn in black, with one point on it marked. No vectors are drawn.     "
},
{
  "id": "ex-skel-planes-intersection",
  "level": "2",
  "url": "subsec-skel-planes-intersection.html#ex-skel-planes-intersection",
  "type": "Example",
  "number": "3.6.9",
  "title": "The line of intersection of two planes.",
  "body": " The line of intersection of two planes   Find the parametric equations of the line of intersection of the two planes and .   Solution.      Blank box in four rows, for the two normal vectors, for their cross product, for a point common to both planes, and for the parametric equations of the line of intersection.     "
},
{
  "id": "subsec-skel-planes-distance",
  "level": "1",
  "url": "subsec-skel-planes-distance.html",
  "type": "Subsection",
  "number": "3.6.6",
  "title": "Distance of a Point from a Plane",
  "body": " Distance of a Point from a Plane  Our goal here is to find the distance of the point from a plane, given a point on the plane and the normal vector , as shown in . Derive a formula for it.     Blank box in two rows, one for the length of the projection written out and one for the simplified distance formula.     Distance from a point to a plane       The distance of the point from the plane is the magnitude of the projection of onto the normal vector . The corner mark records that the dashed segment meets the plane at a right angle, so it is parallel to .    A parallelogram represents a plane seen in perspective. From a point P on the plane, a blue normal vector n points straight up and a green vector points up and to the right to a point S above the plane. A dashed dark red segment drops vertically from S to the plane; its length d is the distance from S to the plane, which equals the magnitude of the projection of P S onto n. A small square corner mark where the dashed segment meets the plane shows that the segment is perpendicular to the plane, and a grey dashed segment on the plane joins P to the foot of that drop.       Distance from a point to a plane   Find the distance from the point to the plane with equation .   Solution.      Blank box in three rows, for the normal vector and a point on the plane, for the vector P S and its dot product with the normal, and for the distance.       Shortest distance from a point to a plane   Find the shortest distance from the point to the plane .   Solution.      Blank box in four rows, for the normal vector and a point on the plane, for the vector P S and its dot product with the normal, for the distance, and for the point of the plane closest to S.      "
},
{
  "id": "fig-skel-planes-distance",
  "level": "2",
  "url": "subsec-skel-planes-distance.html#fig-skel-planes-distance",
  "type": "Figure",
  "number": "3.6.10",
  "title": "",
  "body": " The distance of the point from the plane is the magnitude of the projection of onto the normal vector . The corner mark records that the dashed segment meets the plane at a right angle, so it is parallel to .    A parallelogram represents a plane seen in perspective. From a point P on the plane, a blue normal vector n points straight up and a green vector points up and to the right to a point S above the plane. A dashed dark red segment drops vertically from S to the plane; its length d is the distance from S to the plane, which equals the magnitude of the projection of P S onto n. A small square corner mark where the dashed segment meets the plane shows that the segment is perpendicular to the plane, and a grey dashed segment on the plane joins P to the foot of that drop.     "
},
{
  "id": "ex-skel-planes-distance",
  "level": "2",
  "url": "subsec-skel-planes-distance.html#ex-skel-planes-distance",
  "type": "Example",
  "number": "3.6.11",
  "title": "Distance from a point to a plane.",
  "body": " Distance from a point to a plane   Find the distance from the point to the plane with equation .   Solution.      Blank box in three rows, for the normal vector and a point on the plane, for the vector P S and its dot product with the normal, and for the distance.     "
},
{
  "id": "ex-skel-planes-distance-shortest",
  "level": "2",
  "url": "subsec-skel-planes-distance.html#ex-skel-planes-distance-shortest",
  "type": "Example",
  "number": "3.6.12",
  "title": "Shortest distance from a point to a plane.",
  "body": " Shortest distance from a point to a plane   Find the shortest distance from the point to the plane .   Solution.      Blank box in four rows, for the normal vector and a point on the plane, for the vector P S and its dot product with the normal, for the distance, and for the point of the plane closest to S.     "
},
{
  "id": "subsec-skel-parabola",
  "level": "1",
  "url": "subsec-skel-parabola.html",
  "type": "Subsection",
  "number": "3.7.1",
  "title": "Parabola",
  "body": " Parabola    A parabola is the set of points in a plane that are equidistant from a fixed point (the focus ) and a fixed line (the directrix ).    The standard equation follows from that definition and nothing else. Choose coordinates that make the picture symmetric: put the focus at and the directrix at , as in . Derive the standard form.     Blank box in three rows, for the equidistance condition, for the equation after squaring, and for the standard form of the parabola.     The Standard Parabola   The vertex is at the origin, the focus at , and the directrix is the line ; the vertex sits halfway between them. If the curve opens downward, and interchanging the roles of and gives the sideways parabola     The parabola . The point is equidistant from the focus and the directrix .     pval = 0.6  f(x) = x^2\/(4*pval)  xP = 1.9       \\text{directrix: } y=-p   \\text{Focus }(0,p)   \\text{vertex}    P      x^2 = 4py                 Animation: as moves along the parabola, its distance to the focus always equals its distance to the directrix.     From equation to focus and directrix   Find the focus and the directrix of .   Solution.      Blank box in three rows, for completing the square, for the value of p and the vertex, and for the focus and directrix.     Empty coordinate grid running from negative one half to two and a half horizontally and negative one and a quarter to one vertically, for sketching the parabola of the example with its focus and directrix.       From focus and directrix to equation (a sideways parabola)   Find the equation of the parabola whose focus is and whose directrix is the vertical line . In which direction does it open?   Solution.      Blank box in two rows, one for the equidistance condition squared and expanded and one for the equation, the direction of opening, and the value of p.     Empty coordinate grid running from negative three to five and a half horizontally and negative five to five vertically, for sketching the sideways parabola with its focus and vertical directrix.      "
},
{
  "id": "def-skel-parabola",
  "level": "2",
  "url": "subsec-skel-parabola.html#def-skel-parabola",
  "type": "Definition",
  "number": "3.7.1",
  "title": "",
  "body": "  A parabola is the set of points in a plane that are equidistant from a fixed point (the focus ) and a fixed line (the directrix ).   "
},
{
  "id": "fig-skel-parabola-def",
  "level": "2",
  "url": "subsec-skel-parabola.html#fig-skel-parabola-def",
  "type": "Figure",
  "number": "3.7.2",
  "title": "",
  "body": " The parabola . The point is equidistant from the focus and the directrix .     pval = 0.6  f(x) = x^2\/(4*pval)  xP = 1.9       \\text{directrix: } y=-p   \\text{Focus }(0,p)   \\text{vertex}    P      x^2 = 4py               "
},
{
  "id": "vid-skel-parabola-focus",
  "level": "2",
  "url": "subsec-skel-parabola.html#vid-skel-parabola-focus",
  "type": "Figure",
  "number": "3.7.3",
  "title": "",
  "body": " Animation: as moves along the parabola, its distance to the focus always equals its distance to the directrix.   "
},
{
  "id": "ex-skel-parabola-1",
  "level": "2",
  "url": "subsec-skel-parabola.html#ex-skel-parabola-1",
  "type": "Example",
  "number": "3.7.4",
  "title": "From equation to focus and directrix.",
  "body": " From equation to focus and directrix   Find the focus and the directrix of .   Solution.      Blank box in three rows, for completing the square, for the value of p and the vertex, and for the focus and directrix.     Empty coordinate grid running from negative one half to two and a half horizontally and negative one and a quarter to one vertically, for sketching the parabola of the example with its focus and directrix.     "
},
{
  "id": "ex-skel-parabola-2",
  "level": "2",
  "url": "subsec-skel-parabola.html#ex-skel-parabola-2",
  "type": "Example",
  "number": "3.7.5",
  "title": "From focus and directrix to equation (a sideways parabola).",
  "body": " From focus and directrix to equation (a sideways parabola)   Find the equation of the parabola whose focus is and whose directrix is the vertical line . In which direction does it open?   Solution.      Blank box in two rows, one for the equidistance condition squared and expanded and one for the equation, the direction of opening, and the value of p.     Empty coordinate grid running from negative three to five and a half horizontally and negative five to five vertically, for sketching the sideways parabola with its focus and vertical directrix.     "
},
{
  "id": "subsec-skel-ellipse",
  "level": "1",
  "url": "subsec-skel-ellipse.html",
  "type": "Subsection",
  "number": "3.7.2",
  "title": "Ellipse",
  "body": " Ellipse    An ellipse is the set of points in a plane the sum of whose distances from two fixed points and (the foci ) is constant.     The Standard Ellipse  An ellipse centred at the origin with its foci on the -axis has the standard form The segment joining and is the semi-major axis , the segment joining and is the semi-minor axis , and the foci satisfy .    An ellipse with foci and . Each slanted segment from to a focus has length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2         a  a      F_1(c,0)  F_2(-c,0)   (0,b)  (0,-b)  (a,0)  (-a,0)  \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1                Animation: as travels around the ellipse, the sum of its distances to the two foci stays fixed at .    Where do the formulas for come from? Two evaluations of do all the work. Carry them out.     Blank box in three rows, for the sum of the focal radii at the vertex, for the right triangle at the co-vertex, and for the reason the relation between a, b, and c carries a minus sign.     Focal Relation for the Ellipse       Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; sliding it to the co-vertex builds the right triangle giving .     Horizontal ellipse   Sketch the graph of and locate the foci.   Solution.      Blank box in three rows, for the standard form of the ellipse, for the semi-axes and the direction of the major axis, and for c and the foci.     Empty coordinate grid running from negative three and a half to three and a half horizontally and negative two and a half to two and a half vertically, for sketching the horizontal ellipse and its foci.       Animation: in practice, put the equation in standard form and read off the larger denominator; then is the semi-major axis, measured from the center to a vertex.     A vertical ellipse (foci on the -axis)   Sketch the graph of and locate the foci.   Solution.      Blank box in three rows, for the standard form, for the semi-axes and the direction of the major axis, and for c and the foci.     Empty coordinate grid running from negative five to five horizontally and negative six to six vertically, for sketching the vertical ellipse and its foci.      "
},
{
  "id": "def-skel-ellipse",
  "level": "2",
  "url": "subsec-skel-ellipse.html#def-skel-ellipse",
  "type": "Definition",
  "number": "3.7.6",
  "title": "",
  "body": "  An ellipse is the set of points in a plane the sum of whose distances from two fixed points and (the foci ) is constant.   "
},
{
  "id": "skel-summary-ellipse-2",
  "level": "2",
  "url": "subsec-skel-ellipse.html#skel-summary-ellipse-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "semi-major axis semi-minor axis "
},
{
  "id": "fig-skel-ellipse-def",
  "level": "2",
  "url": "subsec-skel-ellipse.html#fig-skel-ellipse-def",
  "type": "Figure",
  "number": "3.7.7",
  "title": "",
  "body": " An ellipse with foci and . Each slanted segment from to a focus has length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2         a  a      F_1(c,0)  F_2(-c,0)   (0,b)  (0,-b)  (a,0)  (-a,0)  \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1              "
},
{
  "id": "vid-skel-ellipse-sum",
  "level": "2",
  "url": "subsec-skel-ellipse.html#vid-skel-ellipse-sum",
  "type": "Figure",
  "number": "3.7.8",
  "title": "",
  "body": " Animation: as travels around the ellipse, the sum of its distances to the two foci stays fixed at .   "
},
{
  "id": "vid-skel-ellipse-formula-a",
  "level": "2",
  "url": "subsec-skel-ellipse.html#vid-skel-ellipse-formula-a",
  "type": "Figure",
  "number": "3.7.9",
  "title": "",
  "body": " Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; sliding it to the co-vertex builds the right triangle giving .   "
},
{
  "id": "ex-skel-ellipse-1",
  "level": "2",
  "url": "subsec-skel-ellipse.html#ex-skel-ellipse-1",
  "type": "Example",
  "number": "3.7.10",
  "title": "Horizontal ellipse.",
  "body": " Horizontal ellipse   Sketch the graph of and locate the foci.   Solution.      Blank box in three rows, for the standard form of the ellipse, for the semi-axes and the direction of the major axis, and for c and the foci.     Empty coordinate grid running from negative three and a half to three and a half horizontally and negative two and a half to two and a half vertically, for sketching the horizontal ellipse and its foci.     "
},
{
  "id": "vid-skel-ellipse-find-a",
  "level": "2",
  "url": "subsec-skel-ellipse.html#vid-skel-ellipse-find-a",
  "type": "Figure",
  "number": "3.7.11",
  "title": "",
  "body": " Animation: in practice, put the equation in standard form and read off the larger denominator; then is the semi-major axis, measured from the center to a vertex.   "
},
{
  "id": "ex-skel-ellipse-2",
  "level": "2",
  "url": "subsec-skel-ellipse.html#ex-skel-ellipse-2",
  "type": "Example",
  "number": "3.7.12",
  "title": "A vertical ellipse (foci on the <span class=\"process-math\">\\(y\\)<\/span>-axis).",
  "body": " A vertical ellipse (foci on the -axis)   Sketch the graph of and locate the foci.   Solution.      Blank box in three rows, for the standard form, for the semi-axes and the direction of the major axis, and for c and the foci.     Empty coordinate grid running from negative five to five horizontally and negative six to six vertically, for sketching the vertical ellipse and its foci.     "
},
{
  "id": "subsec-skel-hyperbola",
  "level": "1",
  "url": "subsec-skel-hyperbola.html",
  "type": "Subsection",
  "number": "3.7.3",
  "title": "Hyperbola",
  "body": " Hyperbola    A hyperbola is the set of points in a plane the difference of whose distances from two fixed points and (the foci ) is constant.     The Standard Hyperbola  A hyperbola centred at the origin with its foci on the -axis has the standard form Its vertices are , the foci satisfy , and the asymptotes are .    A hyperbola opening left and right, with vertices , foci , and asymptotes .     aa = 2  bb = 1.6  cc = sqrt(aa^2 + bb^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2         y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x      F_1(c,0)  F_2(-c,0)      V_1  V_2  \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1                Animation: as moves along a branch, the absolute difference of its distances to the foci stays fixed at , while the branch hugs its asymptotes.    The formulas for arise exactly as they did for the ellipse, with sums replaced by differences. Work them out.     Blank box in three rows, for the difference of the focal radii at the vertex, for the right triangle in the central box, and for the contrast with the ellipse.     Focal Relation for the Hyperbola       Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; the central box then builds the right triangle giving .    The same box explains the asymptotes. Show where they come from.     Blank box in four rows, for solving the standard equation for y, for the limiting lines, for the reason the branches never meet the asymptotes, and for the slopes in the vertical case.     The central box has half-width and half-height . Its diagonals, extended, are exactly the asymptotes: the diagonal to the corner has run and rise , hence slope .     aa = 2  bb = 1.6  H(x,y) = x^2\/aa^2 - y^2\/bb^2                       (a,b)  a  b  y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x  \\text{central box}                   Horizontal hyperbola   Find the foci and asymptotes of the hyperbola and sketch its graph.   Solution.      Blank box in three rows, for the standard form, for a, b and the direction of opening, and for c, the foci and the asymptotes.     Empty coordinate grid running from negative nine to nine horizontally and negative eight to eight vertically, for sketching the horizontal hyperbola with its central box and asymptotes.       Animation: in practice, put the equation in standard form and read off the denominator under the positive term; then is measured along the transverse axis, from the center to a vertex.     A vertical hyperbola (opens up and down)   Find the vertices, foci, and asymptotes of and sketch its graph.   Solution.      Blank box in three rows, for the standard form, for a, b and the vertices, and for c, the foci and the asymptotes.     Empty coordinate grid running from negative nine to nine horizontally and negative eight to eight vertically, for sketching the vertical hyperbola with its central box and asymptotes.      "
},
{
  "id": "def-skel-hyperbola",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#def-skel-hyperbola",
  "type": "Definition",
  "number": "3.7.13",
  "title": "",
  "body": "  A hyperbola is the set of points in a plane the difference of whose distances from two fixed points and (the foci ) is constant.   "
},
{
  "id": "fig-skel-hyperbola-def",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#fig-skel-hyperbola-def",
  "type": "Figure",
  "number": "3.7.14",
  "title": "",
  "body": " A hyperbola opening left and right, with vertices , foci , and asymptotes .     aa = 2  bb = 1.6  cc = sqrt(aa^2 + bb^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2         y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x      F_1(c,0)  F_2(-c,0)      V_1  V_2  \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1              "
},
{
  "id": "vid-skel-hyperbola-diff",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#vid-skel-hyperbola-diff",
  "type": "Figure",
  "number": "3.7.15",
  "title": "",
  "body": " Animation: as moves along a branch, the absolute difference of its distances to the foci stays fixed at , while the branch hugs its asymptotes.   "
},
{
  "id": "vid-skel-hyperbola-formula-a",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#vid-skel-hyperbola-formula-a",
  "type": "Figure",
  "number": "3.7.16",
  "title": "",
  "body": " Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; the central box then builds the right triangle giving .   "
},
{
  "id": "fig-skel-hyperbola-box",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#fig-skel-hyperbola-box",
  "type": "Figure",
  "number": "3.7.17",
  "title": "",
  "body": " The central box has half-width and half-height . Its diagonals, extended, are exactly the asymptotes: the diagonal to the corner has run and rise , hence slope .     aa = 2  bb = 1.6  H(x,y) = x^2\/aa^2 - y^2\/bb^2                       (a,b)  a  b  y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x  \\text{central box}                 "
},
{
  "id": "ex-skel-hyperbola-1",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#ex-skel-hyperbola-1",
  "type": "Example",
  "number": "3.7.18",
  "title": "Horizontal hyperbola.",
  "body": " Horizontal hyperbola   Find the foci and asymptotes of the hyperbola and sketch its graph.   Solution.      Blank box in three rows, for the standard form, for a, b and the direction of opening, and for c, the foci and the asymptotes.     Empty coordinate grid running from negative nine to nine horizontally and negative eight to eight vertically, for sketching the horizontal hyperbola with its central box and asymptotes.     "
},
{
  "id": "vid-skel-hyperbola-find-a",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#vid-skel-hyperbola-find-a",
  "type": "Figure",
  "number": "3.7.19",
  "title": "",
  "body": " Animation: in practice, put the equation in standard form and read off the denominator under the positive term; then is measured along the transverse axis, from the center to a vertex.   "
},
{
  "id": "ex-skel-hyperbola-2",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#ex-skel-hyperbola-2",
  "type": "Example",
  "number": "3.7.20",
  "title": "A vertical hyperbola (opens up and down).",
  "body": " A vertical hyperbola (opens up and down)   Find the vertices, foci, and asymptotes of and sketch its graph.   Solution.      Blank box in three rows, for the standard form, for a, b and the vertices, and for c, the foci and the asymptotes.     Empty coordinate grid running from negative nine to nine horizontally and negative eight to eight vertically, for sketching the vertical hyperbola with its central box and asymptotes.     "
},
{
  "id": "subsec-skel-app-reflector",
  "level": "1",
  "url": "subsec-skel-app-reflector.html",
  "type": "Subsection",
  "number": "3.7.4",
  "title": "*Application: Parabolic Reflectors",
  "body": " *Application: Parabolic Reflectors   Starred section. This one is for the interested reader. It will not be examined.  Satellite dishes, radio telescopes, headlights, and solar cookers are all parabolic in cross-section, and for one reason: a parabola has a reflection property . Every ray travelling parallel to the axis of the parabola reflects off the curve and passes through the focus . Run the argument backwards and a source placed at the focus emits a perfectly parallel beam which is why a headlight is shaped this way too.  This is not a coincidence of the shape; it follows from the equidistance definition ( ). For the tangent at the point has slope , and a short computation shows that the incoming vertical ray and the segment from that point to make equal angles with the normal. The law of reflection then sends every such ray straight to the focus, so that is where the receiver goes.   A parabolic dish. Rays arriving parallel to the axis (orange) reflect off the dish (red) and all converge on the focus, where the receiver sits.     pval = 0.6  f(x) = x^2\/(4*pval)               \\text{focus (receiver)}  \\text{incoming parallel rays}               Animation: parallel rays strike the dish at different points and all reflect through the single focus.     Placing the receiver   A satellite dish has a parabolic cross-section that is feet wide and foot deep at its center. How far from the vertex should the receiver be mounted?   Solution.      Blank box in three rows, for a point on the rim of the dish, for the value of p, and for the position of the receiver.      "
},
{
  "id": "subsec-skel-app-reflector-3",
  "level": "2",
  "url": "subsec-skel-app-reflector.html#subsec-skel-app-reflector-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "reflection property "
},
{
  "id": "fig-skel-parabola-reflector",
  "level": "2",
  "url": "subsec-skel-app-reflector.html#fig-skel-parabola-reflector",
  "type": "Figure",
  "number": "3.7.21",
  "title": "",
  "body": " A parabolic dish. Rays arriving parallel to the axis (orange) reflect off the dish (red) and all converge on the focus, where the receiver sits.     pval = 0.6  f(x) = x^2\/(4*pval)               \\text{focus (receiver)}  \\text{incoming parallel rays}             "
},
{
  "id": "vid-skel-parabolic-reflector",
  "level": "2",
  "url": "subsec-skel-app-reflector.html#vid-skel-parabolic-reflector",
  "type": "Figure",
  "number": "3.7.22",
  "title": "",
  "body": " Animation: parallel rays strike the dish at different points and all reflect through the single focus.   "
},
{
  "id": "ex-skel-app-reflector",
  "level": "2",
  "url": "subsec-skel-app-reflector.html#ex-skel-app-reflector",
  "type": "Example",
  "number": "3.7.23",
  "title": "Placing the receiver.",
  "body": " Placing the receiver   A satellite dish has a parabolic cross-section that is feet wide and foot deep at its center. How far from the vertex should the receiver be mounted?   Solution.      Blank box in three rows, for a point on the rim of the dish, for the value of p, and for the position of the receiver.     "
},
{
  "id": "subsec-skel-app-whisper",
  "level": "1",
  "url": "subsec-skel-app-whisper.html",
  "type": "Subsection",
  "number": "3.7.5",
  "title": "*Application: Whispering Galleries",
  "body": " *Application: Whispering Galleries   Starred section. This one is for the interested reader. It will not be examined.  An ellipse has a reflection property of its own: a ray leaving one focus reflects off the ellipse and passes through the other focus. In a room whose ceiling is a half-ellipse the dome of St. Paul's Cathedral, or Statuary Hall in the U.S. Capitol a whisper released at one focus is gathered up by the whole ceiling and delivered to a listener standing at the other focus, while people in between hear nothing.  The constant-sum definition ( ) explains why it works so well. Every path from one focus to the wall and on to the other focus has the same total length, no matter where it strikes. So the reflected sound does not merely arrive at the far focus: it arrives from every direction at the same instant , in phase, and the pieces reinforce one another instead of smearing out. That is what makes a whisper audible across the room.  Write down that common length, and say why the phrase in phase is the key to the effect.     Blank box in two rows, one for the common length of every reflected path and one for why arriving in phase matters.     The interior of St. Paul's Cathedral beneath Wren's dome. Hand-coloured aquatint by Thomas Rowlandson and Augustus Pugin, from Ackermann's Microcosm of London (1809). Public domain, via The Metropolitan Museum of Art .    A hand-coloured aquatint from 1809 showing the interior of Saint Paul's Cathedral, looking up toward the great dome above the crossing, with small figures of visitors walking the marble floor below.      A whispering gallery seen from above. Five sound paths leave the speaker at one focus, bounce off the elliptical wall, and all arrive at the listener at the other focus. Each path has the same total length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2  Px(t) = aa*cos(t)  Py(t) = bb*sin(t)                 F_2  \\text{speaker}   F_1  \\text{listener}                Animation: sound leaves one focus in many directions, reflects off the wall, and reconverges at the other focus every path the same length .     Where should the listener stand?   A whispering gallery is feet long and feet wide. Where should the speaker and the listener stand, and how far does the whisper travel on its way across?   Solution.      Blank box in three rows, for the semi-axes and the focal distance, for where the two people stand, and for the distance the whisper travels.      "
},
{
  "id": "fig-skel-stpauls-1809",
  "level": "2",
  "url": "subsec-skel-app-whisper.html#fig-skel-stpauls-1809",
  "type": "Figure",
  "number": "3.7.24",
  "title": "",
  "body": " The interior of St. Paul's Cathedral beneath Wren's dome. Hand-coloured aquatint by Thomas Rowlandson and Augustus Pugin, from Ackermann's Microcosm of London (1809). Public domain, via The Metropolitan Museum of Art .    A hand-coloured aquatint from 1809 showing the interior of Saint Paul's Cathedral, looking up toward the great dome above the crossing, with small figures of visitors walking the marble floor below.    "
},
{
  "id": "fig-skel-ellipse-whisper",
  "level": "2",
  "url": "subsec-skel-app-whisper.html#fig-skel-ellipse-whisper",
  "type": "Figure",
  "number": "3.7.25",
  "title": "",
  "body": " A whispering gallery seen from above. Five sound paths leave the speaker at one focus, bounce off the elliptical wall, and all arrive at the listener at the other focus. Each path has the same total length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2  Px(t) = aa*cos(t)  Py(t) = bb*sin(t)                 F_2  \\text{speaker}   F_1  \\text{listener}              "
},
{
  "id": "vid-skel-whispering-gallery",
  "level": "2",
  "url": "subsec-skel-app-whisper.html#vid-skel-whispering-gallery",
  "type": "Figure",
  "number": "3.7.26",
  "title": "",
  "body": " Animation: sound leaves one focus in many directions, reflects off the wall, and reconverges at the other focus every path the same length .   "
},
{
  "id": "ex-skel-app-whisper",
  "level": "2",
  "url": "subsec-skel-app-whisper.html#ex-skel-app-whisper",
  "type": "Example",
  "number": "3.7.27",
  "title": "Where should the listener stand?",
  "body": " Where should the listener stand?   A whispering gallery is feet long and feet wide. Where should the speaker and the listener stand, and how far does the whisper travel on its way across?   Solution.      Blank box in three rows, for the semi-axes and the focal distance, for where the two people stand, and for the distance the whisper travels.     "
},
{
  "id": "subsec-skel-app-loran",
  "level": "1",
  "url": "subsec-skel-app-loran.html",
  "type": "Subsection",
  "number": "3.7.6",
  "title": "*Application: Hyperbolic Navigation (LORAN)",
  "body": " *Application: Hyperbolic Navigation (LORAN)   Starred section. This one is for the interested reader. It will not be examined.  Progress in electrical engineering enabled navigation systems based on the transmission of electromagnetic waves. One example is LORAN-C marine navigation, developed in the United States during World War II. A vessel receives a synchronized signal from a pair of transmitters; the signal from the more distant transmitter arrives later, so the measured delay determines the difference between the vessel's distances to the two transmitters, where is the signal speed.  Say what that single measurement tells the vessel, and what a second one adds.     Blank box in three rows, for the curve a single delay determines, for what the sign of the delay adds, and for what a second measurement contributes.     Hyperbolic navigation. The measured delay places the unknown position on the solid hyperbola with foci at the receivers and ; a different delay would place it on the dashed one instead.     cc = 3  aa = 1.5  bb = sqrt(cc^2 - aa^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2  aa2 = 0.7  bb2 = sqrt(cc^2 - aa2^2)  H2(x,y) = x^2\/aa2^2 - y^2\/bb2^2  sP = 0.9          A   P_2   P_1  |r_2-r_1|=2a  r_2  r_1                  Animation: the point moves, and both signal distances and change but their difference does not, tracing out the hyperbola.     Locating a hiker from three receivers   Three receivers , , and are deployed in the landscape. The figure captures the distances we know. Emma's tourist navigation device sends a signal to all three receivers. The signal arrives at receivers and at the same time, and at receiver it arrives microseconds later. Where is Emma located? Assume the signal travels km per second, and determine the position in a suitably chosen coordinate system.   The exercise data: and are km apart, and is km directly above the point km beyond .                 48\\ \\text{km}      12\\ \\text{km}       36\\ \\text{km}   P_2   P_1   P_3                Solution.      Blank box in six rows, for translating the timing facts into geometry, for the choice of coordinates and the positions of the three receivers, for the perpendicular bisector, for the hyperbola, for solving the two together, and for the answer with its check.       What if Emma were not equidistant from and ?  The exercise was arranged so that the signal reached and simultaneously, and that is what kept the algebra easy: a distance difference of zero is the degenerate case of the hyperbola, and the locus collapses to a straight line, the perpendicular bisector of . We then only had to substitute a linear parametrization into one quadratic equation.  If the two arrival times differed, the delay would instead give a nonzero difference , and Emma would lie on a genuine second hyperbola, with foci and tilted, since its focal axis is not parallel to a coordinate axis. Locating her would then mean intersecting the correct branches of two hyperbolas, as in the figure below. Conceptually nothing changes each measurement contributes one curve, and the position is their common point but algebraically we would be solving two quadratic equations together rather than a linear one and a quadratic one.    Two measurements fix the position. The first delay (receivers , ) puts on the blue branch; the second (receivers , ) puts it on the purple branch. The position is at the crossing, and the dashed segments show the three distances , , .     sP = 0.9  Px = 1.5*cosh(sP)  Py = sqrt(6.75)*sinh(sP)  k1 = sqrt((Px+3)^2 + Py^2) - sqrt((Px-3)^2 + Py^2)  k2 = sqrt((Px+1)^2 + (Py-3.8)^2) - sqrt((Px-3)^2 + Py^2)  H1(x,y) = sqrt((x+3)^2 + y^2) - sqrt((x-3)^2 + y^2)  H2(x,y) = sqrt((x+1)^2 + (y-3.8)^2) - sqrt((x-3)^2 + y^2)         r_1  r_2  r_3          r_2-r_1=2a  r_3-r_1=2a'    A   P_1   P_2   P_3                   "
},
{
  "id": "fig-skel-hyperbola-loran",
  "level": "2",
  "url": "subsec-skel-app-loran.html#fig-skel-hyperbola-loran",
  "type": "Figure",
  "number": "3.7.28",
  "title": "",
  "body": " Hyperbolic navigation. The measured delay places the unknown position on the solid hyperbola with foci at the receivers and ; a different delay would place it on the dashed one instead.     cc = 3  aa = 1.5  bb = sqrt(cc^2 - aa^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2  aa2 = 0.7  bb2 = sqrt(cc^2 - aa2^2)  H2(x,y) = x^2\/aa2^2 - y^2\/bb2^2  sP = 0.9          A   P_2   P_1  |r_2-r_1|=2a  r_2  r_1                "
},
{
  "id": "vid-skel-hyperbolic-navigation",
  "level": "2",
  "url": "subsec-skel-app-loran.html#vid-skel-hyperbolic-navigation",
  "type": "Figure",
  "number": "3.7.29",
  "title": "",
  "body": " Animation: the point moves, and both signal distances and change but their difference does not, tracing out the hyperbola.   "
},
{
  "id": "ex-skel-app-loran",
  "level": "2",
  "url": "subsec-skel-app-loran.html#ex-skel-app-loran",
  "type": "Example",
  "number": "3.7.30",
  "title": "Locating a hiker from three receivers.",
  "body": " Locating a hiker from three receivers   Three receivers , , and are deployed in the landscape. The figure captures the distances we know. Emma's tourist navigation device sends a signal to all three receivers. The signal arrives at receivers and at the same time, and at receiver it arrives microseconds later. Where is Emma located? Assume the signal travels km per second, and determine the position in a suitably chosen coordinate system.   The exercise data: and are km apart, and is km directly above the point km beyond .                 48\\ \\text{km}      12\\ \\text{km}       36\\ \\text{km}   P_2   P_1   P_3                Solution.      Blank box in six rows, for translating the timing facts into geometry, for the choice of coordinates and the positions of the three receivers, for the perpendicular bisector, for the hyperbola, for solving the two together, and for the answer with its check.     "
},
{
  "id": "rem-skel-loran-two-hyperbolas",
  "level": "2",
  "url": "subsec-skel-app-loran.html#rem-skel-loran-two-hyperbolas",
  "type": "Remark",
  "number": "3.7.32",
  "title": "What if Emma were not equidistant from <span class=\"process-math\">\\(P_1\\)<\/span> and <span class=\"process-math\">\\(P_3\\text{?}\\)<\/span>",
  "body": " What if Emma were not equidistant from and ?  The exercise was arranged so that the signal reached and simultaneously, and that is what kept the algebra easy: a distance difference of zero is the degenerate case of the hyperbola, and the locus collapses to a straight line, the perpendicular bisector of . We then only had to substitute a linear parametrization into one quadratic equation.  If the two arrival times differed, the delay would instead give a nonzero difference , and Emma would lie on a genuine second hyperbola, with foci and tilted, since its focal axis is not parallel to a coordinate axis. Locating her would then mean intersecting the correct branches of two hyperbolas, as in the figure below. Conceptually nothing changes each measurement contributes one curve, and the position is their common point but algebraically we would be solving two quadratic equations together rather than a linear one and a quadratic one.  "
},
{
  "id": "fig-skel-hyperbola-loran-fix",
  "level": "2",
  "url": "subsec-skel-app-loran.html#fig-skel-hyperbola-loran-fix",
  "type": "Figure",
  "number": "3.7.33",
  "title": "",
  "body": " Two measurements fix the position. The first delay (receivers , ) puts on the blue branch; the second (receivers , ) puts it on the purple branch. The position is at the crossing, and the dashed segments show the three distances , , .     sP = 0.9  Px = 1.5*cosh(sP)  Py = sqrt(6.75)*sinh(sP)  k1 = sqrt((Px+3)^2 + Py^2) - sqrt((Px-3)^2 + Py^2)  k2 = sqrt((Px+1)^2 + (Py-3.8)^2) - sqrt((Px-3)^2 + Py^2)  H1(x,y) = sqrt((x+3)^2 + y^2) - sqrt((x-3)^2 + y^2)  H2(x,y) = sqrt((x+1)^2 + (y-3.8)^2) - sqrt((x-3)^2 + y^2)         r_1  r_2  r_3          r_2-r_1=2a  r_3-r_1=2a'    A   P_1   P_2   P_3                  "
},
{
  "id": "subsec-skel-elliptical-paraboloid",
  "level": "1",
  "url": "subsec-skel-elliptical-paraboloid.html",
  "type": "Subsection",
  "number": "3.8.1",
  "title": "Elliptical Paraboloid",
  "body": " Elliptical Paraboloid  We begin with the case in which and appear squared with coefficients of the same sign, while appears only to the first power. In equation , take , , , , and . Equation then reduces to the surface known as an elliptical paraboloid .  Find its traces in the planes , , and .     Blank box in four rows, one for each of the three traces and one for the name of the surface.     Grids for the traces of the elliptical paraboloid in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.       Slicing the elliptical paraboloid with planes , , and .      Slicing with planes , , and . Use it to check the traces you found.    "
},
{
  "id": "subsec-skel-elliptical-paraboloid-2",
  "level": "2",
  "url": "subsec-skel-elliptical-paraboloid.html#subsec-skel-elliptical-paraboloid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "elliptical paraboloid "
},
{
  "id": "fig-skel-elliptical-paraboloid-traces",
  "level": "2",
  "url": "subsec-skel-elliptical-paraboloid.html#fig-skel-elliptical-paraboloid-traces",
  "type": "Figure",
  "number": "3.8.1",
  "title": "",
  "body": " Grids for the traces of the elliptical paraboloid in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.    "
},
{
  "id": "fig-skel-elliptical-paraboloid-slices",
  "level": "2",
  "url": "subsec-skel-elliptical-paraboloid.html#fig-skel-elliptical-paraboloid-slices",
  "type": "Figure",
  "number": "3.8.2",
  "title": "",
  "body": " Slicing the elliptical paraboloid with planes , , and .   "
},
{
  "id": "fig-skel-elliptical-paraboloid-video",
  "level": "2",
  "url": "subsec-skel-elliptical-paraboloid.html#fig-skel-elliptical-paraboloid-video",
  "type": "Figure",
  "number": "3.8.3",
  "title": "",
  "body": " Slicing with planes , , and . Use it to check the traces you found.   "
},
{
  "id": "subsec-skel-hyperbolic-paraboloid",
  "level": "1",
  "url": "subsec-skel-hyperbolic-paraboloid.html",
  "type": "Subsection",
  "number": "3.8.2",
  "title": "Hyperbolic Paraboloid",
  "body": " Hyperbolic Paraboloid  Now change a single sign: keep to the first power, but let the squared terms in and carry opposite signs. In equation , take , , , , and . Equation becomes a hyperbolic paraboloid . That one sign is enough to change the surface completely.  Take the same three planes , , and as in , and find the traces.     Blank box in four rows, one for each of the three traces and one for the name of the surface.     Grids for the traces of the hyperbolic paraboloid in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.       Slicing the hyperbolic paraboloid with planes , , and .      Slicing with planes , , and . Use it to check the traces you found.    "
},
{
  "id": "subsec-skel-hyperbolic-paraboloid-2",
  "level": "2",
  "url": "subsec-skel-hyperbolic-paraboloid.html#subsec-skel-hyperbolic-paraboloid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic paraboloid "
},
{
  "id": "fig-skel-hyperbolic-paraboloid-traces",
  "level": "2",
  "url": "subsec-skel-hyperbolic-paraboloid.html#fig-skel-hyperbolic-paraboloid-traces",
  "type": "Figure",
  "number": "3.8.4",
  "title": "",
  "body": " Grids for the traces of the hyperbolic paraboloid in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.    "
},
{
  "id": "fig-skel-hyperbolic-paraboloid-slices",
  "level": "2",
  "url": "subsec-skel-hyperbolic-paraboloid.html#fig-skel-hyperbolic-paraboloid-slices",
  "type": "Figure",
  "number": "3.8.5",
  "title": "",
  "body": " Slicing the hyperbolic paraboloid with planes , , and .   "
},
{
  "id": "fig-skel-hyperbolic-paraboloid-video",
  "level": "2",
  "url": "subsec-skel-hyperbolic-paraboloid.html#fig-skel-hyperbolic-paraboloid-video",
  "type": "Figure",
  "number": "3.8.6",
  "title": "",
  "body": " Slicing with planes , , and . Use it to check the traces you found.   "
},
{
  "id": "subsec-skel-ellipsoid",
  "level": "1",
  "url": "subsec-skel-ellipsoid.html",
  "type": "Subsection",
  "number": "3.8.3",
  "title": "Ellipsoid",
  "body": " Ellipsoid  Suppose next that all three variables appear squared with coefficients of the same sign, and that no linear term is present at all. In equation , take , , , , and . Equation reduces to an ellipsoid .  Find the traces in the three coordinate planes , , and .     Blank box in four rows, one for each of the three traces and one for the name of the surface.     Grids for the traces of the ellipsoid in the coordinate planes , , and .     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=0, for sketching the trace of the surface in that plane.       Slicing the ellipsoid with planes , , and .      Slicing the ellipsoid with planes , , and . Use it to check the traces you found.    "
},
{
  "id": "subsec-skel-ellipsoid-2",
  "level": "2",
  "url": "subsec-skel-ellipsoid.html#subsec-skel-ellipsoid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "ellipsoid "
},
{
  "id": "fig-skel-ellipsoid-traces",
  "level": "2",
  "url": "subsec-skel-ellipsoid.html#fig-skel-ellipsoid-traces",
  "type": "Figure",
  "number": "3.8.7",
  "title": "",
  "body": " Grids for the traces of the ellipsoid in the coordinate planes , , and .     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=0, for sketching the trace of the surface in that plane.    "
},
{
  "id": "fig-skel-ellipsoid-slices",
  "level": "2",
  "url": "subsec-skel-ellipsoid.html#fig-skel-ellipsoid-slices",
  "type": "Figure",
  "number": "3.8.8",
  "title": "",
  "body": " Slicing the ellipsoid with planes , , and .   "
},
{
  "id": "fig-skel-ellipsoid-video",
  "level": "2",
  "url": "subsec-skel-ellipsoid.html#fig-skel-ellipsoid-video",
  "type": "Figure",
  "number": "3.8.9",
  "title": "",
  "body": " Slicing the ellipsoid with planes , , and . Use it to check the traces you found.   "
},
{
  "id": "subsec-skel-elliptic-cone",
  "level": "1",
  "url": "subsec-skel-elliptic-cone.html",
  "type": "Subsection",
  "number": "3.8.4",
  "title": "Elliptic Cone",
  "body": " Elliptic Cone  Finally, keep all three squared terms, but let the coefficient of be negative and set the constant on the right-hand side to zero. In equation , take , , , , and . Equation becomes an elliptic cone .  Find the traces in the planes , , and .     Blank box in four rows, one for each of the three traces and one for the name of the surface.     Grids for the traces of the elliptic cone in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.       Slicing the elliptic cone with planes , , and .      Slicing the elliptic cone with planes , , and . Use it to check the traces you found.    "
},
{
  "id": "subsec-skel-elliptic-cone-2",
  "level": "2",
  "url": "subsec-skel-elliptic-cone.html#subsec-skel-elliptic-cone-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "elliptic cone "
},
{
  "id": "fig-skel-elliptic-cone-traces",
  "level": "2",
  "url": "subsec-skel-elliptic-cone.html#fig-skel-elliptic-cone-traces",
  "type": "Figure",
  "number": "3.8.10",
  "title": "",
  "body": " Grids for the traces of the elliptic cone in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.    "
},
{
  "id": "fig-skel-elliptic-cone-slices",
  "level": "2",
  "url": "subsec-skel-elliptic-cone.html#fig-skel-elliptic-cone-slices",
  "type": "Figure",
  "number": "3.8.11",
  "title": "",
  "body": " Slicing the elliptic cone with planes , , and .   "
},
{
  "id": "fig-skel-elliptic-cone-video",
  "level": "2",
  "url": "subsec-skel-elliptic-cone.html#fig-skel-elliptic-cone-video",
  "type": "Figure",
  "number": "3.8.12",
  "title": "",
  "body": " Slicing the elliptic cone with planes , , and . Use it to check the traces you found.   "
},
{
  "id": "subsec-skel-hyperboloids",
  "level": "1",
  "url": "subsec-skel-hyperboloids.html",
  "type": "Subsection",
  "number": "3.8.5",
  "title": "Hyperboloids",
  "body": " Hyperboloids  The two remaining quadric surfaces are left for you to explore. The aim of this subsection is to practice the slicing method of the previous subsections on a new pair of surfaces and, in doing so, to see what separates a hyperboloid of one sheet from a hyperboloid of two sheets.   Slicing the Hyperboloids   Use the same slicing method as in the previous subsections to study the two surfaces both of which come from equation . For the first surface , , , , and ; for the second surface , , , , and . For the ellipsoid all three squared terms were positive; here exactly one squared term is negative for the first surface and exactly two are negative for the second. Keep this count in mind as you work through the traces. Discover why the first is called a hyperboloid of one sheet while the second is called a hyperboloid of two sheets . Pay particular attention to the traces in the horizontal planes : they are what tells the two surfaces apart.     For the surface , find the trace in the plane for an arbitrary constant , and the traces in the coordinate planes and . For which values of does the plane actually intersect the surface? Identify each trace as an ellipse, parabola, or hyperbola.     Blank box in three rows, for the horizontal trace, for the values of c that give a trace, and for the two traces in the coordinate planes.     Grids for the traces of the hyperboloid of one sheet in the coordinate planes , , and .     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=0, for sketching the trace of the surface in that plane.       Slicing the hyperboloid of one sheet with planes , , and .      Slicing the hyperboloid of one sheet with planes , , and . Use it to check the traces you found.        Repeat the analysis for the surface . For which values of does the plane intersect the surface this time? What happens for between those values?     Blank box in three rows, for the horizontal trace, for the three cases in c, and for the two traces in the coordinate planes.     Grids for the traces of the hyperboloid of two sheets in the coordinate planes , , and a plane that meets it.     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=c, for sketching the trace of the surface in that plane.       Slicing the hyperboloid of two sheets with planes , , and .      Slicing the hyperboloid of two sheets with planes , , and . Use it to check the traces you found.        Using only the traces in the planes , explain why the first surface is called a hyperboloid of one sheet and the second a hyperboloid of two sheets . Can you predict the number of sheets directly from the signs in the equation?     Blank box in three rows, for the explanation from the horizontal traces, for the sign rule, and for how to identify the axis.       "
},
{
  "id": "activity-skel-hyperboloids",
  "level": "2",
  "url": "subsec-skel-hyperboloids.html#activity-skel-hyperboloids",
  "type": "Activity",
  "number": "3.8.5.1",
  "title": "Slicing the Hyperboloids.",
  "body": " Slicing the Hyperboloids   Use the same slicing method as in the previous subsections to study the two surfaces both of which come from equation . For the first surface , , , , and ; for the second surface , , , , and . For the ellipsoid all three squared terms were positive; here exactly one squared term is negative for the first surface and exactly two are negative for the second. Keep this count in mind as you work through the traces. Discover why the first is called a hyperboloid of one sheet while the second is called a hyperboloid of two sheets . Pay particular attention to the traces in the horizontal planes : they are what tells the two surfaces apart.     For the surface , find the trace in the plane for an arbitrary constant , and the traces in the coordinate planes and . For which values of does the plane actually intersect the surface? Identify each trace as an ellipse, parabola, or hyperbola.     Blank box in three rows, for the horizontal trace, for the values of c that give a trace, and for the two traces in the coordinate planes.     Grids for the traces of the hyperboloid of one sheet in the coordinate planes , , and .     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=0, for sketching the trace of the surface in that plane.       Slicing the hyperboloid of one sheet with planes , , and .      Slicing the hyperboloid of one sheet with planes , , and . Use it to check the traces you found.        Repeat the analysis for the surface . For which values of does the plane intersect the surface this time? What happens for between those values?     Blank box in three rows, for the horizontal trace, for the three cases in c, and for the two traces in the coordinate planes.     Grids for the traces of the hyperboloid of two sheets in the coordinate planes , , and a plane that meets it.     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=c, for sketching the trace of the surface in that plane.       Slicing the hyperboloid of two sheets with planes , , and .      Slicing the hyperboloid of two sheets with planes , , and . Use it to check the traces you found.        Using only the traces in the planes , explain why the first surface is called a hyperboloid of one sheet and the second a hyperboloid of two sheets . Can you predict the number of sheets directly from the signs in the equation?     Blank box in three rows, for the explanation from the horizontal traces, for the sign rule, and for how to identify the axis.      "
},
{
  "id": "subsec-skel-quadric-summary",
  "level": "1",
  "url": "subsec-skel-quadric-summary.html",
  "type": "Subsection",
  "number": "3.8.6",
  "title": "Summary of the Quadric Surfaces",
  "body": " Summary of the Quadric Surfaces  We collect the six surfaces of this section in . For each one the table gives its equation, a picture of the surface, and the equation and type of the cross-section cut by the planes , , and ; a cell also notes any value of for which that slice is just a point or a pair of lines. Every entry is one you worked out above, so use the table to check your completed notes, and keep it afterwards as a reference. A printable copy is available as a PDF .   The six parent quadric surfaces, with the equation and type of the slice cut by each family of coordinate planes , , and .   A table of the six quadric surfaces. Each row gives the equation, a three-dimensional picture of the surface, and, for the x-equals-c, y-equals-c, and z-equals-c planes, the equation of the cross-section, its type (parabola, ellipse, or hyperbola with its opening direction), and any value of c for which the slice is only a point or a pair of lines.      The quadric surfaces told by their slices, on the parent graphs , , , , and .     retells the table on the parent graphs, the ones whose coefficients are all or : slicing with , , and gives two parabolas and a circle for the paraboloid, two pairs of crossing lines and circles for the cone, and two hyperbolas and a circle for each hyperboloid. It then tells the two hyperboloids apart by rearranging their equations: has a circle at every height, so nothing restricts and the surface is one sheet, while needs , so the slab is empty and the surface splits in two. The hyperbolic paraboloid comes last, with its two parabolas of opposite types and its hyperbolas.  "
},
{
  "id": "fig-skel-quadric-summary",
  "level": "2",
  "url": "subsec-skel-quadric-summary.html#fig-skel-quadric-summary",
  "type": "Figure",
  "number": "3.8.19",
  "title": "",
  "body": " The six parent quadric surfaces, with the equation and type of the slice cut by each family of coordinate planes , , and .   A table of the six quadric surfaces. Each row gives the equation, a three-dimensional picture of the surface, and, for the x-equals-c, y-equals-c, and z-equals-c planes, the equation of the cross-section, its type (parabola, ellipse, or hyperbola with its opening direction), and any value of c for which the slice is only a point or a pair of lines.    "
},
{
  "id": "fig-skel-quadric-summary-video",
  "level": "2",
  "url": "subsec-skel-quadric-summary.html#fig-skel-quadric-summary-video",
  "type": "Figure",
  "number": "3.8.20",
  "title": "",
  "body": " The quadric surfaces told by their slices, on the parent graphs , , , , and .   "
},
{
  "id": "subsec-skel-quadric-applications",
  "level": "1",
  "url": "subsec-skel-quadric-applications.html",
  "type": "Subsection",
  "number": "3.8.7",
  "title": "Quadric Surfaces in the World",
  "body": " Quadric Surfaces in the World  The surfaces of this section are more than abstract shapes. Each one appears in the physical world, and often it appears because of the very geometric properties we have been discovering by slicing.   Elliptical paraboloid. A paraboloid has a striking reflective property: every ray travelling parallel to its axis bounces off the surface and passes through a single point, the focus. This is why the dishes of radio telescopes and satellite receivers, and the reflectors behind car headlights and solar concentrators, are shaped like paraboloids they gather parallel incoming rays to one point, or, run in reverse, send rays out in a single parallel beam. The benefit is sensitivity: because parallel rays converge on the focus no matter where they strike the surface, enlarging the dish simply gathers more of a faint signal onto the same receiver, letting a radio telescope detect fainter and more distant objects. The National Radio Astronomy Observatory explains how a parabolic dish bounces incoming radio waves to a focus .   The dishes of the Very Large Array are elliptical paraboloids, focusing incoming radio waves onto a single receiver. (Photo: Wikimedia Commons, CC BY 3.0.)   A row of large white parabolic radio-telescope dishes on a desert plain.     Hyperbolic paraboloid. The saddle is doubly ruled : through every point pass two straight lines that lie entirely on the surface, just like the flat traces the two crossing lines in the plane  that appear when we slice it in . A doubly curved roof can therefore be built out of straight beams, or poured over straight formwork, which makes the hyperbolic paraboloid both strong and inexpensive to build. It is the shape of many saddle roofs and of Félix Candela's thin concrete shells and, on a smaller scale, of a Pringles potato chip. The benefit is efficiency: a thin shell of this shape carries its load by compression and tension acting within the surface rather than by bending, so it can roof a very wide span with only a few inches of material. Encyclopaedia Britannica's article on shell structures describes how such curved roofs are engineered from straight lines.   The roof of the Scotiabank Saddledome in Calgary is a hyperbolic paraboloid. (Photo: Wikimedia Commons, CC BY-SA 3.0.)   A large arena whose roof dips in the middle and rises at the sides like a saddle.     Ellipsoid. An ellipsoid has two focal points, and a wave leaving one focus reflects off the surface straight toward the other. In a whispering gallery a whisper at one focus is heard clearly across the room at the other; in medical lithotripsy a shock wave generated at one focus is focused onto a kidney stone placed at the other, breaking it apart without surgery. On the largest scale, the Earth itself is modeled as a slightly flattened ellipsoid the reference ellipsoid against which GPS coordinates are measured. The benefit of this two-focus focusing is precision without contact: a lithotripter can concentrate its energy on a stone deep inside the body while sparing the surrounding tissue. Modeling the Earth as an ellipsoid brings a different benefit a single smooth equation captures its slight flattening, giving GPS a far more accurate reference than a sphere would. NOAA's National Geodetic Survey describes the reference ellipsoids that anchor those coordinates.   The Earth is modeled as an oblate ellipsoid, the reference surface behind GPS coordinates. (Image: NASA.)   A photograph of the whole Earth from space, very nearly spherical but slightly flattened.     Elliptic cone. When an aircraft flies faster than sound, the pressure waves it creates pile up into a cone that trails behind it, the Mach cone. The sonic boom you hear is the instant this cone of compressed air sweeps past you. This cone is not a design choice but an unavoidable consequence of the motion; even so, its geometry is informative: the sine of its half-angle equals , where is the Mach number, so a narrower cone means a faster aircraft. NASA's Glenn Research Center describes how supersonic disturbances stay confined within this cone .   A fighter jet at transonic speed, wrapped in a cone-shaped condensation cloud that traces out the Mach cone. (Photo: U.S. Navy.)   A jet in flight enveloped by a cone-shaped white cloud of condensed water vapor.     Hyperboloid of one sheet. Like the saddle, this surface is ruled  recall the two straight-line traces we found in the planes in . Because straight members can be arranged to sweep out its double curvature, it can be built cheaply from straight beams or straight formwork while remaining very stiff. This is exactly why the cooling towers of power plants, and open lattice towers such as Vladimir Shukhov's, are hyperboloids of one sheet. The benefit is that stiffness and wind resistance come almost for free: because the surface is ruled, the whole tower is assembled from straight, easily fabricated members, so it reaches great height with remarkably little material. The University of Houston's Engines of Our Ingenuity tells the story of Shukhov and these ruled towers.   A power-plant cooling tower is a hyperboloid of one sheet, assembled from straight structural members. (Photo: Wikimedia Commons, CC BY 3.0.)   A tall concrete cooling tower that narrows to a waist in the middle and flares out at the top and bottom.     Hyperboloid of two sheets. Like the ellipse, a hyperbola has two foci, and a ray aimed at one focus reflects toward the other. Reflecting telescopes of the Cassegrain and Ritchey Chrétien type including the Hubble Space Telescope use mirrors ground to hyperboloidal shapes to fold a long optical path into a short tube. The same two-focus idea drives hyperbolic navigation : comparing the arrival times of two signals places a receiver on a hyperboloid, and intersecting several such surfaces is how systems from LORAN to GPS pin down a location. The benefit is sharpness in a compact instrument: the paired hyperboloidal mirrors fold a long focal length into a short tube and cancel the aberrations that would blur a simpler design, keeping Hubble's images crisp across its whole field of view. NASA explains how these curved mirrors gather starlight in its overview of the Hubble Space Telescope's optics .   The Hubble Space Telescope focuses light with hyperboloidal mirrors. (Image: NASA.)   The cylindrical Hubble Space Telescope in orbit above the Earth.    "
},
{
  "id": "subsec-skel-quadric-applications-3",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Elliptical paraboloid. "
},
{
  "id": "fig-skel-app-paraboloid",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-paraboloid",
  "type": "Figure",
  "number": "3.8.21",
  "title": "",
  "body": " The dishes of the Very Large Array are elliptical paraboloids, focusing incoming radio waves onto a single receiver. (Photo: Wikimedia Commons, CC BY 3.0.)   A row of large white parabolic radio-telescope dishes on a desert plain.   "
},
{
  "id": "subsec-skel-quadric-applications-5",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperbolic paraboloid. doubly ruled "
},
{
  "id": "fig-skel-app-hyperbolic-paraboloid",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-hyperbolic-paraboloid",
  "type": "Figure",
  "number": "3.8.22",
  "title": "",
  "body": " The roof of the Scotiabank Saddledome in Calgary is a hyperbolic paraboloid. (Photo: Wikimedia Commons, CC BY-SA 3.0.)   A large arena whose roof dips in the middle and rises at the sides like a saddle.   "
},
{
  "id": "subsec-skel-quadric-applications-7",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Ellipsoid. lithotripsy "
},
{
  "id": "fig-skel-app-ellipsoid",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-ellipsoid",
  "type": "Figure",
  "number": "3.8.23",
  "title": "",
  "body": " The Earth is modeled as an oblate ellipsoid, the reference surface behind GPS coordinates. (Image: NASA.)   A photograph of the whole Earth from space, very nearly spherical but slightly flattened.   "
},
{
  "id": "subsec-skel-quadric-applications-9",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-9",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Elliptic cone. sonic boom "
},
{
  "id": "fig-skel-app-cone",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-cone",
  "type": "Figure",
  "number": "3.8.24",
  "title": "",
  "body": " A fighter jet at transonic speed, wrapped in a cone-shaped condensation cloud that traces out the Mach cone. (Photo: U.S. Navy.)   A jet in flight enveloped by a cone-shaped white cloud of condensed water vapor.   "
},
{
  "id": "subsec-skel-quadric-applications-11",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-11",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperboloid of one sheet. ruled "
},
{
  "id": "fig-skel-app-hyperboloid-one-sheet",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-hyperboloid-one-sheet",
  "type": "Figure",
  "number": "3.8.25",
  "title": "",
  "body": " A power-plant cooling tower is a hyperboloid of one sheet, assembled from straight structural members. (Photo: Wikimedia Commons, CC BY 3.0.)   A tall concrete cooling tower that narrows to a waist in the middle and flares out at the top and bottom.   "
},
{
  "id": "subsec-skel-quadric-applications-13",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-13",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperboloid of two sheets. hyperbolic navigation "
},
{
  "id": "fig-skel-app-hyperboloid-two-sheets",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-hyperboloid-two-sheets",
  "type": "Figure",
  "number": "3.8.26",
  "title": "",
  "body": " The Hubble Space Telescope focuses light with hyperboloidal mirrors. (Image: NASA.)   The cylindrical Hubble Space Telescope in orbit above the Earth.   "
},
{
  "id": "subsec-skel-cylinders",
  "level": "1",
  "url": "subsec-skel-cylinders.html",
  "type": "Subsection",
  "number": "3.8.8",
  "title": "Cylinders",
  "body": " Cylinders  One family of surfaces is still missing from this section, and it is the one whose name you already know. In everyday language a cylinder is a tin can; in this section the word means something broader, and the tin can is only the most familiar member of the family.    A cylinder is the set of all lines that are parallel to a given line and pass through a given plane curve, which is known as the generating curve of the cylinder.    The lines are called the rulings of the cylinder, and together they sweep out the surface, as in . Nothing in the definition asks the generating curve to be a circle, or even to be closed: any plane curve will do, and the rulings may be parallel to any line.   A cylinder: the lines through a plane curve (the generating curve) that are parallel to a given line .   A wavy curve C drawn in the xz-plane, and through each of its points a line parallel to the y-axis; the lines together form a corrugated sheet. A dashed line L parallel to the rulings stands to one side.     In this section the given line will always be parallel to one of the coordinate axes and the generating curve will lie in the coordinate plane perpendicular to it. That special position makes a cylinder easy to recognize from its equation, and the definition itself is all we need to draw it, as the next example shows.   A parabolic cylinder   Identify and sketch the surface .   Solution. (Which variable is missing from the equation? Sketch the generating curve in the coordinate plane of the other two variables and mark a point on it. Explain why the whole line through parallel to the axis of the missing variable lies on the surface, then use to name the surface.)     Blank box in four rows: the missing variable, the generating curve and its plane, a point P with the reason the line through P parallel to the axis of the missing variable lies on the surface, and the name of the surface.     Grids for the surface : the generating curve in the -plane, and the surface built from the line through and the other parallel lines.     Empty coordinate grid for the y=0, for sketching the generating curve.     Empty three-dimensional axes in a box, for sketching the generating curve, the line through P parallel to the axis of the missing variable, and the other parallel lines.       Building the surface from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.      Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines. Use it to check your sketch.      A word of warning. The equation is the equation of a parabola when we work in the -plane and the equation of a parabolic cylinder when we work in space. The equation alone cannot tell you which is meant; the context must. In this section, and in every chapter that follows, an equation in , , and describes a surface, even when one of the three letters happens not to appear.   A circular cylinder along the -axis   Identify and sketch the surface .   Solution. (Which variable is missing this time? Sketch the generating curve in the coordinate plane of the other two variables and mark a point on it. Explain why the whole line through parallel to the axis of the missing variable lies on the surface, then name the surface and say which axis is its axis.)     Blank box in four rows: the missing variable, the generating curve and its plane, a point P with the reason the line through P parallel to the axis of the missing variable lies on the surface, and the name of the surface with its axis.     Grids for the surface : the generating curve in the -plane, and the surface built from the line through and the other parallel lines.     Empty coordinate grid for the x=0, for sketching the generating curve.     Empty three-dimensional axes in a box, for sketching the generating curve, the line through P parallel to the axis of the missing variable, and the other parallel lines.       Building the surface from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.      Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines. Use it to check your sketch.      The two examples share one pattern, and it is the whole test for a cylinder in standard position. (State the test, say in which coordinate plane the generating curve then lies and which axis the rulings are parallel to, and decide whether every cylinder is a quadric surface: give an example of one that is not.)     Blank box in four rows: the test for a cylinder, where its generating curve lives, the direction of its rulings, and an example of a cylinder that is not a quadric surface.    "
},
{
  "id": "def-skel-cylinder",
  "level": "2",
  "url": "subsec-skel-cylinders.html#def-skel-cylinder",
  "type": "Definition",
  "number": "3.8.27",
  "title": "",
  "body": "  A cylinder is the set of all lines that are parallel to a given line and pass through a given plane curve, which is known as the generating curve of the cylinder.   "
},
{
  "id": "subsec-skel-cylinders-4",
  "level": "2",
  "url": "subsec-skel-cylinders.html#subsec-skel-cylinders-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "rulings "
},
{
  "id": "fig-skel-cylinder-definition",
  "level": "2",
  "url": "subsec-skel-cylinders.html#fig-skel-cylinder-definition",
  "type": "Figure",
  "number": "3.8.28",
  "title": "",
  "body": " A cylinder: the lines through a plane curve (the generating curve) that are parallel to a given line .   A wavy curve C drawn in the xz-plane, and through each of its points a line parallel to the y-axis; the lines together form a corrugated sheet. A dashed line L parallel to the rulings stands to one side.    "
},
{
  "id": "ex-skel-parabolic-cylinder",
  "level": "2",
  "url": "subsec-skel-cylinders.html#ex-skel-parabolic-cylinder",
  "type": "Example",
  "number": "3.8.29",
  "title": "A parabolic cylinder.",
  "body": " A parabolic cylinder   Identify and sketch the surface .   Solution. (Which variable is missing from the equation? Sketch the generating curve in the coordinate plane of the other two variables and mark a point on it. Explain why the whole line through parallel to the axis of the missing variable lies on the surface, then use to name the surface.)     Blank box in four rows: the missing variable, the generating curve and its plane, a point P with the reason the line through P parallel to the axis of the missing variable lies on the surface, and the name of the surface.     Grids for the surface : the generating curve in the -plane, and the surface built from the line through and the other parallel lines.     Empty coordinate grid for the y=0, for sketching the generating curve.     Empty three-dimensional axes in a box, for sketching the generating curve, the line through P parallel to the axis of the missing variable, and the other parallel lines.       Building the surface from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.      Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines. Use it to check your sketch.     "
},
{
  "id": "ex-skel-circular-cylinder",
  "level": "2",
  "url": "subsec-skel-cylinders.html#ex-skel-circular-cylinder",
  "type": "Example",
  "number": "3.8.33",
  "title": "A circular cylinder along the <span class=\"process-math\">\\(x\\)<\/span>-axis.",
  "body": " A circular cylinder along the -axis   Identify and sketch the surface .   Solution. (Which variable is missing this time? Sketch the generating curve in the coordinate plane of the other two variables and mark a point on it. Explain why the whole line through parallel to the axis of the missing variable lies on the surface, then name the surface and say which axis is its axis.)     Blank box in four rows: the missing variable, the generating curve and its plane, a point P with the reason the line through P parallel to the axis of the missing variable lies on the surface, and the name of the surface with its axis.     Grids for the surface : the generating curve in the -plane, and the surface built from the line through and the other parallel lines.     Empty coordinate grid for the x=0, for sketching the generating curve.     Empty three-dimensional axes in a box, for sketching the generating curve, the line through P parallel to the axis of the missing variable, and the other parallel lines.       Building the surface from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.      Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines. Use it to check your sketch.     "
},
{
  "id": "subsec-skel-fsv-functions-two-variables",
  "level": "1",
  "url": "subsec-skel-fsv-functions-two-variables.html",
  "type": "Subsection",
  "number": "4.1.1",
  "title": "Functions of Two Variables",
  "body": " Functions of Two Variables   One input and two inputs, side by side. On the left, determines the height . On the right, the pair determines the height , so is now a second input. Blue marks the input , green marks the second input , and gold marks the single output height in both graphs.    As an example consider . This function takes a pair of real numbers as its input and as an output gives a real number . Evaluate it at the point , and describe its domain. (Substituting is one line. For the domain, ask which pairs the formula accepts, and then which of those keep from going negative the disk drawn in is the second of these.)     Blank box in two rows, one for the value of the function at the given point and one for its domain.     The function takes a point of the disk and returns the single number . The point is sent to .     bt(t) = ((1-t)^2*1.6 + 2*t*(1-t)*7.0 + t^2*9.2, (1-t)^2*1.6 + 2*t*(1-t)*4.6 + t^2*0)  bb(t) = ((1-t)^2*(-1.44) + 2*t*(1-t)*3.8 + t^2*7.6, (1-t)^2*(-2.24) + 2*t*(1-t)*(-4.6) + t^2*0)              x^2+y^2\\le 1   x  y  z   P_0(0.5,0.5)    P(x,y)    f(0.5,0.5)=0.5    z=f(x,y)    f    f                 If we repeat this process for all the points inside the disk, we have a set of points in 3D of the form , which represent a surface known as a paraboloid . The surface is the graph of the function, and it is drawn in . Notice that the point of the domain sits in the -plane, while the corresponding point of the graph lies directly above it.   The graph of over the disk . The point of the domain lies in the -plane and the corresponding point lies on the surface directly above it.    A dome shaped surface, the graph of z equals one minus x squared minus y squared, sitting above a shaded disk in the x y plane. A dashed vertical segment joins the point P nought in the disk to the point P on the surface directly above it.      Read the coordinates of that point of the graph off , and say in one line how the graph of a function of two variables differs from the graph of a function of one variable. (The third coordinate is the number you computed above. For the comparison, count dimensions: what does the input live in, and what does the graph live in?)     Blank box in two rows, one for the coordinates of the point on the surface and one for the comparison between graphs of one and of two variables.    "
},
{
  "id": "fig-skel-fsv-one-vs-two-variables-video",
  "level": "2",
  "url": "subsec-skel-fsv-functions-two-variables.html#fig-skel-fsv-one-vs-two-variables-video",
  "type": "Figure",
  "number": "4.1.1",
  "title": "",
  "body": " One input and two inputs, side by side. On the left, determines the height . On the right, the pair determines the height , so is now a second input. Blue marks the input , green marks the second input , and gold marks the single output height in both graphs.   "
},
{
  "id": "fig-skel-fsv-mapping",
  "level": "2",
  "url": "subsec-skel-fsv-functions-two-variables.html#fig-skel-fsv-mapping",
  "type": "Figure",
  "number": "4.1.2",
  "title": "",
  "body": " The function takes a point of the disk and returns the single number . The point is sent to .     bt(t) = ((1-t)^2*1.6 + 2*t*(1-t)*7.0 + t^2*9.2, (1-t)^2*1.6 + 2*t*(1-t)*4.6 + t^2*0)  bb(t) = ((1-t)^2*(-1.44) + 2*t*(1-t)*3.8 + t^2*7.6, (1-t)^2*(-2.24) + 2*t*(1-t)*(-4.6) + t^2*0)              x^2+y^2\\le 1   x  y  z   P_0(0.5,0.5)    P(x,y)    f(0.5,0.5)=0.5    z=f(x,y)    f    f                "
},
{
  "id": "subsec-skel-fsv-functions-two-variables-6",
  "level": "2",
  "url": "subsec-skel-fsv-functions-two-variables.html#subsec-skel-fsv-functions-two-variables-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "paraboloid graph "
},
{
  "id": "fig-skel-fsv-paraboloid",
  "level": "2",
  "url": "subsec-skel-fsv-functions-two-variables.html#fig-skel-fsv-paraboloid",
  "type": "Figure",
  "number": "4.1.3",
  "title": "",
  "body": " The graph of over the disk . The point of the domain lies in the -plane and the corresponding point lies on the surface directly above it.    A dome shaped surface, the graph of z equals one minus x squared minus y squared, sitting above a shaded disk in the x y plane. A dashed vertical segment joins the point P nought in the disk to the point P on the surface directly above it.     "
},
{
  "id": "subsec-skel-fsv-level-curves",
  "level": "1",
  "url": "subsec-skel-fsv-level-curves.html",
  "type": "Subsection",
  "number": "4.1.2",
  "title": "Level Curves and Contour Maps",
  "body": " Level Curves and Contour Maps  Functions of two variables can be visualized by means of level curves . These are curves that connect points where the function takes on a given value . Take again and find its level curves. (Set and rearrange until only is on the left; the shape should then be recognizable at a glance. Say what curve you get and what its radius is, and note for which values of there is no curve at all.)     Blank box in three rows, for the equation of the level curve, for the shape and radius, and for the values of c that give no curve.     Level Curves of      Fill in the radius for each of the equally spaced values below, then look at , where these curves are drawn on the surface itself as intersections with the horizontal planes . (Notice which way round it goes: larger gives the smaller circle. Say why, from the shape of the surface.)     Blank box with five slots for the radii at the given values of c and a row for why a larger value of c gives a smaller circle.     Level curves of drawn on the surface at the equally spaced heights . The curve at height is the intersection of the graph with the horizontal plane ; higher values of give smaller circles.    A dome shaped surface with several horizontal circles drawn on it at different heights, each in a different colour. The circles are small near the top of the dome and grow larger further down.      Projecting those level curves down into the -plane gives the contour map (or contour plot ) of the function. Draw it on the grid below, labelling each circle with its value of . (Use the same five values, so the contour interval is constant at  that is what makes the spacing of the circles meaningful. After drawing it, say what close-together contours mean and what far-apart ones mean.)     Empty coordinate grid running from negative two to two in both directions, for drawing the contour map of the function.     Blank box in two rows, for what closely spaced contours indicate and what widely spaced contours indicate.     Sketching Level Curves   Sketch some level curves of the function .   Solution. (Set . For the result is a conic you met in ; name it, and give its two semi-axes in terms of . Then sketch the curves for several values of on the grid, and say which direction they are stretched in and by how much. What happens when , and when ?)     Blank box in three rows, for the equation of the level curve, for its shape and semi-axes, and for the two degenerate cases.     Empty coordinate grid taller than it is wide, running from negative one and a half to one and a half horizontally and negative two and a half to two and a half vertically, for sketching the elliptical level curves.    The surface itself is shown in ; it is the elliptic paraboloid of . Use it to check the curves you drew.   The elliptic paraboloid . Slicing it with a horizontal plane produces the ellipses you drew above; the rings drawn here are at the equally spaced heights .    A bowl shaped surface opening upwards, wider in the y direction than in the x direction, with several horizontal elliptical rings drawn on it at different heights.         Level Curves of a Saddle   Sketch some level curves of the function .   Solution. (Set . This time the shape depends on the sign of : for it is a conic you met in , so name it and give its vertices, separately for and , and say what gives. Then sketch the curves for on the grid, and say how the curve for is related to all the others.)     Blank box in five rows, for the equation of the level curve, for its shape and vertices when c is positive, for the case c equals zero, for its shape and vertices when c is negative, and for how the curve at c equals zero is related to the others.     Empty coordinate grid running from negative two and a half to two and a half in both directions, for sketching the level curves of the function.    The surface itself is shown in ; it is the hyperbolic paraboloid of . Use it to check the curves you drew.   The hyperbolic paraboloid over a disk centered at the origin, with heights drawn at half scale. Slicing it with a horizontal plane produces the curves you drew above; the curves drawn here are at the equally spaced heights .   A saddle shaped surface with coloured level curves drawn on it.   A saddle shaped surface over a disk, rising to two high lips over the positive and negative x axis and dipping to two low lips over the positive and negative y axis. Two black lines cross at the centre, where the surface is level. Orange and red curves run across the two high lips, and light and dark blue curves across the two low lips.        "
},
{
  "id": "subsec-skel-fsv-level-curves-2",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#subsec-skel-fsv-level-curves-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "level curves "
},
{
  "id": "fig-skel-fsv-level-curves-3d",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#fig-skel-fsv-level-curves-3d",
  "type": "Figure",
  "number": "4.1.4",
  "title": "",
  "body": " Level curves of drawn on the surface at the equally spaced heights . The curve at height is the intersection of the graph with the horizontal plane ; higher values of give smaller circles.    A dome shaped surface with several horizontal circles drawn on it at different heights, each in a different colour. The circles are small near the top of the dome and grow larger further down.     "
},
{
  "id": "subsec-skel-fsv-level-curves-8",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#subsec-skel-fsv-level-curves-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "contour map contour plot "
},
{
  "id": "ex-skel-fsv-level-curves",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#ex-skel-fsv-level-curves",
  "type": "Example",
  "number": "4.1.5",
  "title": "Sketching Level Curves.",
  "body": " Sketching Level Curves   Sketch some level curves of the function .   Solution. (Set . For the result is a conic you met in ; name it, and give its two semi-axes in terms of . Then sketch the curves for several values of on the grid, and say which direction they are stretched in and by how much. What happens when , and when ?)     Blank box in three rows, for the equation of the level curve, for its shape and semi-axes, and for the two degenerate cases.     Empty coordinate grid taller than it is wide, running from negative one and a half to one and a half horizontally and negative two and a half to two and a half vertically, for sketching the elliptical level curves.    The surface itself is shown in ; it is the elliptic paraboloid of . Use it to check the curves you drew.   The elliptic paraboloid . Slicing it with a horizontal plane produces the ellipses you drew above; the rings drawn here are at the equally spaced heights .    A bowl shaped surface opening upwards, wider in the y direction than in the x direction, with several horizontal elliptical rings drawn on it at different heights.       "
},
{
  "id": "ex-skel-fsv-saddle-level-curves",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#ex-skel-fsv-saddle-level-curves",
  "type": "Example",
  "number": "4.1.7",
  "title": "Level Curves of a Saddle.",
  "body": " Level Curves of a Saddle   Sketch some level curves of the function .   Solution. (Set . This time the shape depends on the sign of : for it is a conic you met in , so name it and give its vertices, separately for and , and say what gives. Then sketch the curves for on the grid, and say how the curve for is related to all the others.)     Blank box in five rows, for the equation of the level curve, for its shape and vertices when c is positive, for the case c equals zero, for its shape and vertices when c is negative, and for how the curve at c equals zero is related to the others.     Empty coordinate grid running from negative two and a half to two and a half in both directions, for sketching the level curves of the function.    The surface itself is shown in ; it is the hyperbolic paraboloid of . Use it to check the curves you drew.   The hyperbolic paraboloid over a disk centered at the origin, with heights drawn at half scale. Slicing it with a horizontal plane produces the curves you drew above; the curves drawn here are at the equally spaced heights .   A saddle shaped surface with coloured level curves drawn on it.   A saddle shaped surface over a disk, rising to two high lips over the positive and negative x axis and dipping to two low lips over the positive and negative y axis. Two black lines cross at the centre, where the surface is level. Orange and red curves run across the two high lips, and light and dark blue curves across the two low lips.       "
},
{
  "id": "subsec-skel-fsv-level-surfaces",
  "level": "1",
  "url": "subsec-skel-fsv-level-surfaces.html",
  "type": "Subsection",
  "number": "4.1.3",
  "title": "More Than Two Variables: Level Surfaces",
  "body": " More Than Two Variables: Level Surfaces  It is not possible to draw the graph of a function of more than two variables. The graph of a function would consist of the set of points in four-dimensional space . However, it is possible to draw the level surfaces of a function of three variables . These are the surfaces with equation   Identify the level surfaces of , then check your answer against . (Write out for this and compare it with . Give the radius in terms of , and say what happens for and for .)     Blank box in two rows, one for the family of level surfaces and their radius and one for the two degenerate cases.     The level surfaces of are spheres. Shown here are , , and , cut away so the inner ones are visible.    Three concentric spheres of radii one, two and three, drawn cut away so that the smaller spheres inside can be seen. Each sphere is a level surface on which the function x squared plus y squared plus z squared is constant.      For functions of four or more variables we can no longer visualize the graph or the level surfaces, and we must rely on intuition developed through the study of functions of two and three variables.   Level Surfaces of a Function of Three Variables   Describe the level surfaces of .   Solution. (Three cases, decided by the sign of . Take first and solve for . For the surfaces are the hyperboloids of ; decide the number of sheets not by drawing but by asking, for each , which values of are possible rearrange so that one side is a square and see whether it can vanish.)     Blank box in three labelled rows, one for each sign of the constant c, for describing the corresponding level surface.     Level surfaces of . For the surface is a hyperboloid of one sheet, for it is a cone, and for it is a hyperboloid of two sheets.    Three surfaces side by side. On the left a hyperboloid of one sheet, a connected surface pinched in at the middle like a cooling tower. In the middle a double cone meeting at a point at the origin. On the right a hyperboloid of two sheets, consisting of two separate bowls, one opening upwards above the origin and one opening downwards below it.       animates the transition. Watch what happens to the surface as passes through zero, and check it against the three cases you just wrote down.    The same three cases, animated. As passes through zero the hyperboloid of two sheets closes up into the cone and then opens out into the hyperboloid of one sheet.       "
},
{
  "id": "subsec-skel-fsv-level-surfaces-2",
  "level": "2",
  "url": "subsec-skel-fsv-level-surfaces.html#subsec-skel-fsv-level-surfaces-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "level surfaces "
},
{
  "id": "fig-skel-fsv-level-spheres",
  "level": "2",
  "url": "subsec-skel-fsv-level-surfaces.html#fig-skel-fsv-level-spheres",
  "type": "Figure",
  "number": "4.1.9",
  "title": "",
  "body": " The level surfaces of are spheres. Shown here are , , and , cut away so the inner ones are visible.    Three concentric spheres of radii one, two and three, drawn cut away so that the smaller spheres inside can be seen. Each sphere is a level surface on which the function x squared plus y squared plus z squared is constant.     "
},
{
  "id": "ex-skel-fsv-level-surfaces",
  "level": "2",
  "url": "subsec-skel-fsv-level-surfaces.html#ex-skel-fsv-level-surfaces",
  "type": "Example",
  "number": "4.1.10",
  "title": "Level Surfaces of a Function of Three Variables.",
  "body": " Level Surfaces of a Function of Three Variables   Describe the level surfaces of .   Solution. (Three cases, decided by the sign of . Take first and solve for . For the surfaces are the hyperboloids of ; decide the number of sheets not by drawing but by asking, for each , which values of are possible rearrange so that one side is a square and see whether it can vanish.)     Blank box in three labelled rows, one for each sign of the constant c, for describing the corresponding level surface.     Level surfaces of . For the surface is a hyperboloid of one sheet, for it is a cone, and for it is a hyperboloid of two sheets.    Three surfaces side by side. On the left a hyperboloid of one sheet, a connected surface pinched in at the middle like a cooling tower. In the middle a double cone meeting at a point at the origin. On the right a hyperboloid of two sheets, consisting of two separate bowls, one opening upwards above the origin and one opening downwards below it.       animates the transition. Watch what happens to the surface as passes through zero, and check it against the three cases you just wrote down.    The same three cases, animated. As passes through zero the hyperboloid of two sheets closes up into the cone and then opens out into the hyperboloid of one sheet.      "
},
{
  "id": "subsec-skel-lim-two-variable",
  "level": "1",
  "url": "subsec-skel-lim-two-variable.html",
  "type": "Subsection",
  "number": "4.2.1",
  "title": "Limits of Two-Variable Functions",
  "body": " Limits of Two-Variable Functions  For , we could ask what value the function approaches when approaches , and there were two possible directions (from the left and from the right) to approach , which we denoted by and . If , then .   For there are only two ways to approach : from the left and from the right. When both one-sided limits agree, their common value is .     f(x) = 1.8 + 0.42*(x-2.2) - 0.18*(x-2.2)^2  curve(t) = (t, f(t))   left(t) = (2.2 - 1.05*(1-t), f(2.2 - 1.05*(1-t)))  right(t) = (2.2 + 1.15*(1-t), f(2.2 + 1.15*(1-t)))   xleft(t) = (1.15 + 0.93*t, 0)  xright(t) = (3.35 - 1.03*t, 0)             f(x) \\to L    f(x) \\to L    x \\to a^-    x \\to a^+   a  L   y=f(x)                  In two variables the situation is richer, because there are infinitely many directions, and indeed infinitely many curved paths, along which a point can approach . This section makes that precise and develops the tools for computing such limits, and for showing that a limit fails to exist.   shows a few of the infinitely many paths along which a point can approach . With that picture in front of you, write down what it takes for the limit to exist, and what it takes to show that it does not.   A few of the infinitely many paths along which a point can approach . The paths may be straight lines or curves, and they may arrive from any direction.      p1(t) = (1.55 + 0.38*(1-t)*sin(4*(1-t)), 1.0 + 1.65*(1-t))  p2(t) = (1.55 - 1.45*(1-t), 1.0 + 0.85*(1-t)^2)  p3(t) = (1.55 + 1.85*(1-t), 1.0 + 0.80*(1-t)^2)  p4(t) = (1.55 + 1.55*(1-t) - 0.30*(1-t)^2, 1.0 - 0.95*(1-t))            (a,b)    a    b                 (One of the two is a statement about every path and the other about just two of them; that asymmetry is the whole working method of this section, so make it explicit. Then say why the one-variable test, checking the limit from the left and from the right, is not enough here.)     Blank box in three rows, for the condition under which the limit exists, for the way to show it does not, and for why the one-variable test does not carry over.     A Limit That Does Not Exist   Consider the function . Does exist?   Solution. (Substituting gives , so approach along the three paths drawn in instead. Restrict to each path first along it becomes a function of alone and notice that each restriction is constant , so no limit needs taking. Then apply the test you wrote down above.)     Blank box in four rows, one for the function restricted to each of the three paths and one for the conclusion about the limit.     Three paths of approach to the origin for . The function is constantly along the two axes and constantly along the line , so no single value is approached and the limit does not exist.     diag(t) = (t, t)         y=x    f=\\tfrac12    f=0    f=0   x  y                puts those same three paths on the surface itself. Click a path on the floor of the figure, or the matching button beneath it, and the piece of the surface above that path is drawn in. Use it to check the three values you found, and say in one line what the picture shows about why no single limit exists.    The three paths of , lifted onto the surface . Choosing or lifts to a path at height , while lifts to one at height , so the two approaches deliver two different numbers and the limit cannot exist.       The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path y=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The green trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path x=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The blue trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined. This differs from the value along either axis, so the two-variable limit does not exist.   A rotatable surface with the path y=x highlighted and its trace at height one half.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The gold trace lies at height one half on both sides of the missing point over the origin, unlike the height zero traces along the axes. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.        Blank workspace for what the lifted paths reveal about the limit.       Properties of Limits   The following rules hold if , , and are real numbers and    1. Sum Rule:     2. Difference Rule:     3. Product Rule:     4. Constant Multiple Rule:  for any number    5. Quotient Rule:  , provided    6. Power Rule: If and are integers with no common factors and , then , provided is a real number. (If is even, we assume that .)     Evaluating a Limit by Direct Substitution   Evaluate    Solution. (Nothing here is indeterminate, so take the two pieces separately by direct substitution and then reassemble them. Name the rule from that lets you split the limit in the first place.)     Blank box in two rows, one for the two limits taken separately and one for recombining them with the named rule.       Evaluating a Limit by Simplifying   Evaluate    Solution. (Direct substitution gives again, but this time the expression factors: pull out of the numerator to reveal a perfect square, and factor the denominator as a difference of squares. One factor then cancels say why that is legitimate as  and what remains submits to direct substitution.)     Blank box in three rows, for factoring the quotient, for justifying the cancellation, and for the resulting limit.       Factoring and the Limit of   Evaluate    Solution. (Direct substitution gives . Factor the difference of cubes and cancel, leaving times a quotient that direct substitution handles; the first factor is a one-variable limit in . Name the rule of that recombines the two.)     Blank box in three rows, for factoring and cancelling, for the limits of the two remaining factors, and for the limit with the named rule.       Straight Lines Are Not Enough   Evaluate the following limit, or show that it does not exist.    Solution. (Shift the point to the origin with , . Find what every straight line through gives, including the vertical one, then try a curve along which the two terms of the denominator are equal, and conclude.)     Blank box in four rows, for the function after shifting the point to the origin, for its limit along straight lines, for its limit along a curve, and for the conclusion.      "
},
{
  "id": "fig-skel-lim-one-variable",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#fig-skel-lim-one-variable",
  "type": "Figure",
  "number": "4.2.1",
  "title": "",
  "body": " For there are only two ways to approach : from the left and from the right. When both one-sided limits agree, their common value is .     f(x) = 1.8 + 0.42*(x-2.2) - 0.18*(x-2.2)^2  curve(t) = (t, f(t))   left(t) = (2.2 - 1.05*(1-t), f(2.2 - 1.05*(1-t)))  right(t) = (2.2 + 1.15*(1-t), f(2.2 + 1.15*(1-t)))   xleft(t) = (1.15 + 0.93*t, 0)  xright(t) = (3.35 - 1.03*t, 0)             f(x) \\to L    f(x) \\to L    x \\to a^-    x \\to a^+   a  L   y=f(x)                 "
},
{
  "id": "fig-skel-lim-paths",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#fig-skel-lim-paths",
  "type": "Figure",
  "number": "4.2.2",
  "title": "",
  "body": " A few of the infinitely many paths along which a point can approach . The paths may be straight lines or curves, and they may arrive from any direction.      p1(t) = (1.55 + 0.38*(1-t)*sin(4*(1-t)), 1.0 + 1.65*(1-t))  p2(t) = (1.55 - 1.45*(1-t), 1.0 + 0.85*(1-t)^2)  p3(t) = (1.55 + 1.85*(1-t), 1.0 + 0.80*(1-t)^2)  p4(t) = (1.55 + 1.55*(1-t) - 0.30*(1-t)^2, 1.0 - 0.95*(1-t))            (a,b)    a    b                "
},
{
  "id": "ex-skel-lim-dne",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-dne",
  "type": "Example",
  "number": "4.2.3",
  "title": "A Limit That Does Not Exist.",
  "body": " A Limit That Does Not Exist   Consider the function . Does exist?   Solution. (Substituting gives , so approach along the three paths drawn in instead. Restrict to each path first along it becomes a function of alone and notice that each restriction is constant , so no limit needs taking. Then apply the test you wrote down above.)     Blank box in four rows, one for the function restricted to each of the three paths and one for the conclusion about the limit.     Three paths of approach to the origin for . The function is constantly along the two axes and constantly along the line , so no single value is approached and the limit does not exist.     diag(t) = (t, t)         y=x    f=\\tfrac12    f=0    f=0   x  y                puts those same three paths on the surface itself. Click a path on the floor of the figure, or the matching button beneath it, and the piece of the surface above that path is drawn in. Use it to check the three values you found, and say in one line what the picture shows about why no single limit exists.    The three paths of , lifted onto the surface . Choosing or lifts to a path at height , while lifts to one at height , so the two approaches deliver two different numbers and the limit cannot exist.       The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path y=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The green trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path x=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The blue trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined. This differs from the value along either axis, so the two-variable limit does not exist.   A rotatable surface with the path y=x highlighted and its trace at height one half.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The gold trace lies at height one half on both sides of the missing point over the origin, unlike the height zero traces along the axes. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.        Blank workspace for what the lifted paths reveal about the limit.     "
},
{
  "id": "thm-skel-lim-properties",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#thm-skel-lim-properties",
  "type": "Theorem",
  "number": "4.2.9",
  "title": "Properties of Limits.",
  "body": " Properties of Limits   The following rules hold if , , and are real numbers and    1. Sum Rule:     2. Difference Rule:     3. Product Rule:     4. Constant Multiple Rule:  for any number    5. Quotient Rule:  , provided    6. Power Rule: If and are integers with no common factors and , then , provided is a real number. (If is even, we assume that .)   "
},
{
  "id": "ex-skel-lim-substitution",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-substitution",
  "type": "Example",
  "number": "4.2.10",
  "title": "Evaluating a Limit by Direct Substitution.",
  "body": " Evaluating a Limit by Direct Substitution   Evaluate    Solution. (Nothing here is indeterminate, so take the two pieces separately by direct substitution and then reassemble them. Name the rule from that lets you split the limit in the first place.)     Blank box in two rows, one for the two limits taken separately and one for recombining them with the named rule.     "
},
{
  "id": "ex-skel-lim-simplify",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-simplify",
  "type": "Example",
  "number": "4.2.11",
  "title": "Evaluating a Limit by Simplifying.",
  "body": " Evaluating a Limit by Simplifying   Evaluate    Solution. (Direct substitution gives again, but this time the expression factors: pull out of the numerator to reveal a perfect square, and factor the denominator as a difference of squares. One factor then cancels say why that is legitimate as  and what remains submits to direct substitution.)     Blank box in three rows, for factoring the quotient, for justifying the cancellation, and for the resulting limit.     "
},
{
  "id": "ex-skel-lim-sine-factor",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-sine-factor",
  "type": "Example",
  "number": "4.2.12",
  "title": "Factoring and the Limit of <span class=\"process-math\">\\(\\frac{\\sin u}{u}\\)<\/span>.",
  "body": " Factoring and the Limit of   Evaluate    Solution. (Direct substitution gives . Factor the difference of cubes and cancel, leaving times a quotient that direct substitution handles; the first factor is a one-variable limit in . Name the rule of that recombines the two.)     Blank box in three rows, for factoring and cancelling, for the limits of the two remaining factors, and for the limit with the named rule.     "
},
{
  "id": "ex-skel-lim-curved-path",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-curved-path",
  "type": "Example",
  "number": "4.2.13",
  "title": "Straight Lines Are Not Enough.",
  "body": " Straight Lines Are Not Enough   Evaluate the following limit, or show that it does not exist.    Solution. (Shift the point to the origin with , . Find what every straight line through gives, including the vertical one, then try a curve along which the two terms of the denominator are equal, and conclude.)     Blank box in four rows, for the function after shifting the point to the origin, for its limit along straight lines, for its limit along a curve, and for the conclusion.     "
},
{
  "id": "subsec-skel-lim-continuity",
  "level": "1",
  "url": "subsec-skel-lim-continuity.html",
  "type": "Subsection",
  "number": "4.2.2",
  "title": "Continuity",
  "body": " Continuity   Continuity at a Point and on the Domain   A function is continuous at the point  if   1.  is defined at ,   2.  exists,   3.  .  A function is continuous if it is continuous at every point of its domain.     Continuity of   Show that the function is continuous everywhere except at .   Solution. (Two separate arguments. Away from the origin, say what kind of function this is and which rule of then settles continuity in one step. At the origin, the work is again with a factor of ; give the two paths and the value along each, and name the condition of that fails.)     Blank box in three rows, for continuity away from the origin, for the two paths at the origin, and for the condition of the definition that fails.       Continuity of   Show that the function is discontinuous at .   Solution. (Start with the whole family of straight lines at once, keeping as a letter; simplify and take . You should get the same answer for every  which is exactly why this example is here, so say what it does not prove. Then look at the degrees in the denominator to see which curved path would make the two terms balance, and try it.)     Blank box in four rows, for the function along the family of straight lines, for what that computation fails to prove, for a curved path that gives a different value, and for the conclusion.     Every straight line through the origin gives the limit , but along the parabola the function is constantly . A limit must agree along all paths, not merely all straight ones.     par(t) = (t^2, t)             x=y^2:\\; f=\\tfrac12    y=mx:\\; f\\to 0   x  y              There is a second route to the same conclusion. Give it. (Once you know the value along the curved path, you do not need a second path at all: compare that value with and use condition 3 of directly.)     Blank workspace for the alternative argument that the function is discontinuous at the origin.       Choosing to Make a Function Continuous   Find so that is continuous everywhere.   Solution. (Factor the numerator as a difference of squares and cancel, saying why that is allowed away from . Take the limit of what remains, choose by condition 3 of , and say why every other point is already fine.)     Blank box in three rows, for factoring and cancelling, for the limit at (1,2), and for the value of c with a word on the other points.      "
},
{
  "id": "def-skel-continuity-two-variables",
  "level": "2",
  "url": "subsec-skel-lim-continuity.html#def-skel-continuity-two-variables",
  "type": "Definition",
  "number": "4.2.14",
  "title": "Continuity at a Point and on the Domain.",
  "body": " Continuity at a Point and on the Domain   A function is continuous at the point  if   1.  is defined at ,   2.  exists,   3.  .  A function is continuous if it is continuous at every point of its domain.   "
},
{
  "id": "ex-skel-cont-2xy",
  "level": "2",
  "url": "subsec-skel-lim-continuity.html#ex-skel-cont-2xy",
  "type": "Example",
  "number": "4.2.15",
  "title": "Continuity of <span class=\"process-math\">\\(\\frac{2xy}{x^2+y^2}\\)<\/span>.",
  "body": " Continuity of   Show that the function is continuous everywhere except at .   Solution. (Two separate arguments. Away from the origin, say what kind of function this is and which rule of then settles continuity in one step. At the origin, the work is again with a factor of ; give the two paths and the value along each, and name the condition of that fails.)     Blank box in three rows, for continuity away from the origin, for the two paths at the origin, and for the condition of the definition that fails.     "
},
{
  "id": "ex-skel-cont-xy2",
  "level": "2",
  "url": "subsec-skel-lim-continuity.html#ex-skel-cont-xy2",
  "type": "Example",
  "number": "4.2.16",
  "title": "Continuity of <span class=\"process-math\">\\(\\frac{xy^2}{x^2+y^4}\\)<\/span>.",
  "body": " Continuity of   Show that the function is discontinuous at .   Solution. (Start with the whole family of straight lines at once, keeping as a letter; simplify and take . You should get the same answer for every  which is exactly why this example is here, so say what it does not prove. Then look at the degrees in the denominator to see which curved path would make the two terms balance, and try it.)     Blank box in four rows, for the function along the family of straight lines, for what that computation fails to prove, for a curved path that gives a different value, and for the conclusion.     Every straight line through the origin gives the limit , but along the parabola the function is constantly . A limit must agree along all paths, not merely all straight ones.     par(t) = (t^2, t)             x=y^2:\\; f=\\tfrac12    y=mx:\\; f\\to 0   x  y              There is a second route to the same conclusion. Give it. (Once you know the value along the curved path, you do not need a second path at all: compare that value with and use condition 3 of directly.)     Blank workspace for the alternative argument that the function is discontinuous at the origin.     "
},
{
  "id": "ex-skel-cont-find-c",
  "level": "2",
  "url": "subsec-skel-lim-continuity.html#ex-skel-cont-find-c",
  "type": "Example",
  "number": "4.2.18",
  "title": "Choosing <span class=\"process-math\">\\(c\\)<\/span> to Make a Function Continuous.",
  "body": " Choosing to Make a Function Continuous   Find so that is continuous everywhere.   Solution. (Factor the numerator as a difference of squares and cancel, saying why that is allowed away from . Take the limit of what remains, choose by condition 3 of , and say why every other point is already fine.)     Blank box in three rows, for factoring and cancelling, for the limit at (1,2), and for the value of c with a word on the other points.     "
},
{
  "id": "subsec-skel-pd-definition",
  "level": "1",
  "url": "subsec-skel-pd-definition.html",
  "type": "Subsection",
  "number": "4.3.1",
  "title": "Definition of Partial Derivatives",
  "body": " Definition of Partial Derivatives  Consider the point on the surface , and the two curves through it cut by the vertical planes and . Each is drawn on its own below, with its tangent line at : for the first and for the second.   The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with a green curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane y equals y nought, and a blue tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.       Asymptote copy of : the curve and its tangent line in the plane . The tangent slope at is .   A grey surface with a green trace, a blue tangent line, and a magenta point P.  The surface z equals 3 minus one quarter x squared minus 0.45 y squared. The trace holds y fixed at 0.5 and passes through P at (0.5, 0.5, 2.825). Its tangent line at P has slope minus 0.25.      The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with an amber curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane x equals x nought, and a dark red tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.       Asymptote copy of : the curve and its tangent line in the plane . The tangent slope at is .   A grey surface with an amber trace, a purple tangent line, and a magenta point P.  The surface z equals 3 minus one quarter x squared minus 0.45 y squared. The trace holds x fixed at 0.5 and passes through P at (0.5, 0.5, 2.825). Its tangent line at P has slope minus 0.45.     Write down the limit definition of each of the two slopes. (Both are the ordinary difference quotient you already know, with one input held still: for , freeze at and give an increment . Say which of the two figures each one belongs to, and which variable is doing the moving.)     Blank box in two rows, one for the limit definition of each of the two partial derivatives.     The Partial Derivatives        builds both pictures up one piece at a time the surface, the cutting plane, the parabola it cuts out, and the tangent line to that parabola first in the plane and then in the plane , closing with both in place. Use it to check the two limits you just wrote down.   The two partial derivatives at , built one at a time: the cut by with its green parabola and blue tangent line of slope , then the cut by with its amber parabola and red tangent line of slope , and finally the two together.    In practice we never evaluate those limits. Say what we do instead. (Compare with the one-variable definition: if never changes, then is a function of alone. State the resulting rule for each variable in a single sentence.)     Blank box in two rows, for the practical rule for computing each partial derivative.     Partial Derivatives as Ordinary Derivatives       Here are some common notations for the partial derivative with respect to : Note that similar notation can be used for the partial derivative with respect to any variable such as and .   is to work by hand: the same surface, the same point and the same two cuts, but you choose which plane slices the surface, watch the parabola it leaves and the tangent line to that parabola at , and turn the picture to see each tangent line at its true steepness.    , to cut open yourself. The plane cuts the green parabola out of the surface, and the blue tangent line to it at has slope , the rate of change of in the -direction; the plane cuts the amber parabola , and the red tangent line to it at has slope , the rate of change of in the -direction.    "
},
{
  "id": "fig-skel-pd-tangent-x",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-tangent-x",
  "type": "Figure",
  "number": "4.3.1",
  "title": "",
  "body": " The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with a green curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane y equals y nought, and a blue tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.     "
},
{
  "id": "fig-skel-pd-tangent-x-asymptote",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-tangent-x-asymptote",
  "type": "Figure",
  "number": "4.3.2",
  "title": "",
  "body": " Asymptote copy of : the curve and its tangent line in the plane . The tangent slope at is .   A grey surface with a green trace, a blue tangent line, and a magenta point P.  The surface z equals 3 minus one quarter x squared minus 0.45 y squared. The trace holds y fixed at 0.5 and passes through P at (0.5, 0.5, 2.825). Its tangent line at P has slope minus 0.25.    "
},
{
  "id": "fig-skel-pd-tangent-y",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-tangent-y",
  "type": "Figure",
  "number": "4.3.3",
  "title": "",
  "body": " The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with an amber curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane x equals x nought, and a dark red tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.     "
},
{
  "id": "fig-skel-pd-tangent-y-asymptote",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-tangent-y-asymptote",
  "type": "Figure",
  "number": "4.3.4",
  "title": "",
  "body": " Asymptote copy of : the curve and its tangent line in the plane . The tangent slope at is .   A grey surface with an amber trace, a purple tangent line, and a magenta point P.  The surface z equals 3 minus one quarter x squared minus 0.45 y squared. The trace holds x fixed at 0.5 and passes through P at (0.5, 0.5, 2.825). Its tangent line at P has slope minus 0.45.    "
},
{
  "id": "fig-skel-pd-two-tangents-video",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-two-tangents-video",
  "type": "Figure",
  "number": "4.3.5",
  "title": "",
  "body": " The two partial derivatives at , built one at a time: the cut by with its green parabola and blue tangent line of slope , then the cut by with its amber parabola and red tangent line of slope , and finally the two together.   "
},
{
  "id": "fig-skel-pd-two-tangents-interactive",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-two-tangents-interactive",
  "type": "Figure",
  "number": "4.3.6",
  "title": "",
  "body": "  , to cut open yourself. The plane cuts the green parabola out of the surface, and the blue tangent line to it at has slope , the rate of change of in the -direction; the plane cuts the amber parabola , and the red tangent line to it at has slope , the rate of change of in the -direction.   "
},
{
  "id": "subsec-skel-pd-examples",
  "level": "1",
  "url": "subsec-skel-pd-examples.html",
  "type": "Subsection",
  "number": "4.3.2",
  "title": "Examples",
  "body": " Examples   Partial Derivatives of   Consider the function and evaluate the following partial derivatives at the point .       Solution. (Do it twice. First straight from the definitions and : freeze one variable, give the other an increment , and simplify the numerator before dividing every term left carries a factor of . Then again by and , holding the other variable constant, and check the two routes agree. This is the surface of ; finish by saying what the two numbers say about it at that point, and why symmetry made them equal.)     Blank box in three rows, for each partial derivative and its value, and for their geometric meaning.       A Quotient with a Trigonometric Term   Consider the function and evaluate the following partial derivatives at the point .       Solution. (For the numerator is a constant, so only the reciprocal needs differentiating; for the whole thing is a quotient in . Watch that is a constant in the second case but not the first.)     Blank box in four rows, for each partial derivative and then its value at the origin.       Partial Derivatives as Slopes on a Surface   Consider the elliptic paraboloid . Evaluate and and explain what these numbers represent.   Solution. (Compute both partials as before. Then, for each, substitute the fixed value to get the equation of the trace curve in that vertical plane, and say which curve of and it is. Compare the two slopes: one tangent line is steeper, and the coefficients in say why.)     Blank box in four rows, for each partial derivative with its trace curve, for the meaning of the numbers, and for the comparison of the two slopes.     The trace cut from by the plane is the parabola . Its tangent line at has slope .    A tall dome shaped surface cut by the vertical plane y equals one. The curve of intersection is drawn in dark blue and labelled C one, and a magenta tangent line touches it at the point 1, 1, 1. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       The trace cut from by the plane is the parabola . Its tangent line at has slope .    The same dome shaped surface, now cut by the vertical plane x equals one. The curve of intersection is drawn in dark blue and labelled C two, and a magenta tangent line touches it at the point 1, 1, 1. This tangent line is noticeably steeper than the one in the previous figure. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       puts the two slices in one picture you can cut open yourself: choose a plane, watch the parabola it leaves on the dome, and see the tangent line appear at . Use it to confirm the comparison you just made the surface should fall away twice as fast in one direction as the other.     and , to cut open. The slice leaves the parabola with tangent slope at ; the slice leaves with tangent slope .       "
},
{
  "id": "ex-skel-pd-paraboloid",
  "level": "2",
  "url": "subsec-skel-pd-examples.html#ex-skel-pd-paraboloid",
  "type": "Example",
  "number": "4.3.7",
  "title": "Partial Derivatives of <span class=\"process-math\">\\(1-x^2-y^2\\)<\/span>.",
  "body": " Partial Derivatives of   Consider the function and evaluate the following partial derivatives at the point .       Solution. (Do it twice. First straight from the definitions and : freeze one variable, give the other an increment , and simplify the numerator before dividing every term left carries a factor of . Then again by and , holding the other variable constant, and check the two routes agree. This is the surface of ; finish by saying what the two numbers say about it at that point, and why symmetry made them equal.)     Blank box in three rows, for each partial derivative and its value, and for their geometric meaning.     "
},
{
  "id": "ex-skel-pd-quotient",
  "level": "2",
  "url": "subsec-skel-pd-examples.html#ex-skel-pd-quotient",
  "type": "Example",
  "number": "4.3.8",
  "title": "A Quotient with a Trigonometric Term.",
  "body": " A Quotient with a Trigonometric Term   Consider the function and evaluate the following partial derivatives at the point .       Solution. (For the numerator is a constant, so only the reciprocal needs differentiating; for the whole thing is a quotient in . Watch that is a constant in the second case but not the first.)     Blank box in four rows, for each partial derivative and then its value at the origin.     "
},
{
  "id": "ex-skel-pd-elliptic",
  "level": "2",
  "url": "subsec-skel-pd-examples.html#ex-skel-pd-elliptic",
  "type": "Example",
  "number": "4.3.9",
  "title": "Partial Derivatives as Slopes on a Surface.",
  "body": " Partial Derivatives as Slopes on a Surface   Consider the elliptic paraboloid . Evaluate and and explain what these numbers represent.   Solution. (Compute both partials as before. Then, for each, substitute the fixed value to get the equation of the trace curve in that vertical plane, and say which curve of and it is. Compare the two slopes: one tangent line is steeper, and the coefficients in say why.)     Blank box in four rows, for each partial derivative with its trace curve, for the meaning of the numbers, and for the comparison of the two slopes.     The trace cut from by the plane is the parabola . Its tangent line at has slope .    A tall dome shaped surface cut by the vertical plane y equals one. The curve of intersection is drawn in dark blue and labelled C one, and a magenta tangent line touches it at the point 1, 1, 1. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       The trace cut from by the plane is the parabola . Its tangent line at has slope .    The same dome shaped surface, now cut by the vertical plane x equals one. The curve of intersection is drawn in dark blue and labelled C two, and a magenta tangent line touches it at the point 1, 1, 1. This tangent line is noticeably steeper than the one in the previous figure. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       puts the two slices in one picture you can cut open yourself: choose a plane, watch the parabola it leaves on the dome, and see the tangent line appear at . Use it to confirm the comparison you just made the surface should fall away twice as fast in one direction as the other.     and , to cut open. The slice leaves the parabola with tangent slope at ; the slice leaves with tangent slope .      "
},
{
  "id": "subsec-skel-pd-second-derivatives",
  "level": "1",
  "url": "subsec-skel-pd-second-derivatives.html",
  "type": "Subsection",
  "number": "4.3.3",
  "title": "Second Derivatives and the Mixed Derivative Theorem",
  "body": " Second Derivatives and the Mixed Derivative Theorem  We also define second derivatives such as by which we mean that we first differentiate with respect to and then with respect to . We can alternatively denote such a second derivative by . Likewise means that we differentiate with respect to twice, and we can alternatively denote such a second derivative by .   Computing Second Partial Derivatives   Consider the function and evaluate the following partial derivatives.        Solution. (Mind the order: in the subscript notation the left letter is differentiated first. Parts A and B start from different first derivatives, so do them independently and then compare the answers the comparison is the point of the exercise. Both need the product rule at the second step.)     Blank box in four rows, for the two first derivatives and then for each of the three second derivatives.       The Mixed Derivative Theorem (Clairaut's Theorem)   If and its partial derivatives , , , and are defined throughout an open region containing a point and are all continuous at , then     Why should the order of differentiation not matter? There is a geometric reason, with no derivative rules involved at all. Work it out. (Start at , step in the -direction and in the -direction, and write down the four heights of the surface above the corners of the resulting rectangle. Group them by the two edges running in the -direction: the difference of those two rises measures how changes as increases. Then group the same four heights by the two edges running in the -direction instead. Both groupings collapse to one four-corner sum ; write it out and notice how it treats and . Then let .)     Blank box in four rows, for the four corner heights, for grouping them along each pair of edges, and for the common four-corner sum and its limit.     Why : the four heights of the surface over the corners of a small rectangle with sides and . Differencing along the two -edges (green, with blue rises) gives approximately ; differencing along the two -edges (amber, with red rises) gives approximately . Both are the same four-corner sum , so shrinking the rectangle to the point gives .    Check against your answers to parts A and B of , and say what practical freedom the theorem gives you.     Blank box in two rows, one for why the two mixed partials agreed and one for the freedom the theorem gives.     Choosing the Convenient Order   Consider and calculate .   Solution. (Do not differentiate in the order the subscript suggests. Look at the second term: it depends on alone, so one of the two orders kills it immediately, and says you are entitled to use that order instead. State which order you chose and why before computing.)     Blank box in three rows, for the order of differentiation chosen with its justification, for the first derivative, and for the resulting mixed partial.      "
},
{
  "id": "ex-skel-pd-second",
  "level": "2",
  "url": "subsec-skel-pd-second-derivatives.html#ex-skel-pd-second",
  "type": "Example",
  "number": "4.3.13",
  "title": "Computing Second Partial Derivatives.",
  "body": " Computing Second Partial Derivatives   Consider the function and evaluate the following partial derivatives.        Solution. (Mind the order: in the subscript notation the left letter is differentiated first. Parts A and B start from different first derivatives, so do them independently and then compare the answers the comparison is the point of the exercise. Both need the product rule at the second step.)     Blank box in four rows, for the two first derivatives and then for each of the three second derivatives.     "
},
{
  "id": "thm-skel-mixed-derivative",
  "level": "2",
  "url": "subsec-skel-pd-second-derivatives.html#thm-skel-mixed-derivative",
  "type": "Theorem",
  "number": "4.3.14",
  "title": "The Mixed Derivative Theorem (Clairaut’s Theorem).",
  "body": " The Mixed Derivative Theorem (Clairaut's Theorem)   If and its partial derivatives , , , and are defined throughout an open region containing a point and are all continuous at , then    "
},
{
  "id": "fig-skel-pd-mixed-commute-video",
  "level": "2",
  "url": "subsec-skel-pd-second-derivatives.html#fig-skel-pd-mixed-commute-video",
  "type": "Figure",
  "number": "4.3.15",
  "title": "",
  "body": " Why : the four heights of the surface over the corners of a small rectangle with sides and . Differencing along the two -edges (green, with blue rises) gives approximately ; differencing along the two -edges (amber, with red rises) gives approximately . Both are the same four-corner sum , so shrinking the rectangle to the point gives .   "
},
{
  "id": "ex-skel-pd-mixed-shortcut",
  "level": "2",
  "url": "subsec-skel-pd-second-derivatives.html#ex-skel-pd-mixed-shortcut",
  "type": "Example",
  "number": "4.3.16",
  "title": "Choosing the Convenient Order.",
  "body": " Choosing the Convenient Order   Consider and calculate .   Solution. (Do not differentiate in the order the subscript suggests. Look at the second term: it depends on alone, so one of the two orders kills it immediately, and says you are entitled to use that order instead. State which order you chose and why before computing.)     Blank box in three rows, for the order of differentiation chosen with its justification, for the first derivative, and for the resulting mixed partial.     "
},
{
  "id": "subsec-skel-cr-one-independent",
  "level": "1",
  "url": "subsec-skel-cr-one-independent.html",
  "type": "Subsection",
  "number": "4.4.1",
  "title": "One Independent Variable",
  "body": " One Independent Variable   Chain Rule for Functions of Two Independent Variables   Consider the two-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives and ,   2.  and are differentiable functions of ,  then the function is a differentiable function of and      Tree diagram for . There are two paths from down to , one through and one through , and the chain rule adds one term for each.               w=f(x,y)    x    y    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{dx}{dt}    \\frac{dy}{dt}                   is how to remember that formula without memorizing it. Work out the reading rule, and label the parts. (Which variable is dependent , which are intermediate , and which is independent ? Then describe how to get from the picture to : something happens along each path, and something else happens between paths. Count the paths and compare with the number of terms.)     Blank box in three rows, for naming the three kinds of variable, for the rule that turns the tree into the formula, and for the count of paths.     We now give a geometric intuition behind the chain rule : why it holds, and in particular why the two rates add , without ever finding an equation for the surface. Imagine a hiker walking over terrain whose elevation is , where measures eastward position and measures northward position. Both coordinates change with time, and , and we want to know how quickly the hiker's elevation changes .   One movement, two components (a top view with schematic contours). The hiker may walk directly from to ; we imagine going from to and then from to only to separate the two contributions to the change in elevation.             \\text{higher ground}     \\text{east}  \\text{north}         A  B  C  \\text{east: } \\Delta x  \\text{north: } \\Delta y  \\text{actual diagonal motion}                 Why splitting the motion works. The total change in elevation depends only on the starting and ending positions , not on which route we imagine between them, so we may compute it in two stages.  (Work out each stage: the elevation change from a small eastward step , then from a small northward step , each in terms of a partial derivative. Add them, divide by , and let ; compare with .)     Blank box in three rows, for the elevation change of the eastward stage, for that of the northward stage, and for their sum and the limit that gives the chain rule.     The central idea: each coordinate motion contributes to the rate of climbing, and those contributions add . A negative contribution means that component of the motion carries the hiker downhill.  We will gain a deeper understanding of this when we discuss directional derivatives, in Section 4.5, Directional Derivatives and Gradient Vectors .   The two-variable chain rule on a hill, in 3D and from above. Two hikers leave together, one walking straight to , the other east to and then north to ; they arrive together and have climbed the same amount. The video then takes the two legs one at a time and lets the step shrink to reach the chain rule.     How Fast Is the Hiker Climbing?   At a particular instant, a hiker is walking on a hill whose elevation (in meters) is , with and measured in kilometers east and north, respectively. We do not know a formula for the hill, only its slopes at the hiker's current position, At that same instant the hiker is moving east at km\/h and north at km\/h: How quickly is the hiker's elevation increasing, in meters per hour?          3\\text{ km\/h east}  4\\text{ km\/h north}  \\text{actual direction}              Solution. (Apply , keeping the eastward and northward contributions separate, and check the units. Then compare the hiker's horizontal walking speed with the vertical climbing rate: which one does the question ask for?)     Blank box in three rows, for the chain rule computation of the climbing rate, for the two contributions and the units, and for the horizontal speed compared with the climbing rate.        Pulling an Espresso Shot   As an espresso shot pours, coffee solids dissolve into the water and the cup fills. The strength of what is in the cup is its concentration  where is the mass of dissolved coffee solids in the cup (in grams) and is the volume of liquid in the cup (in milliliters). Both change during the shot, so and , with in seconds.   An espresso shot pouring into a glass cup, labelled with m of t and V of t, and a box on the cup asking C of t equals what.   A photograph of an espresso shot pouring from a machine into a clear glass cup. A label pointing at the cup reads , mass of dissolved solids (g) , a second reads , volume of liquid (mL) , and a box on the cup asks ? .    At s, At s, is the cup getting stronger or weaker, and how fast?   Solution. (Draw the tree for , , and , and write the chain rule it gives, one term per path, as in . Evaluate and at s with units, and say whether the cup is getting stronger or weaker. Then explain why: factor so that the ratio appears, say what that ratio measures, and compare it with .)     Blank box in four rows, for the tree diagram, for the chain rule for the rate of change of concentration, for the concentration and its rate at twenty seconds, and for the interpretation with the factored derivative.       Pulling an Espresso Shot, Continued   Use the same data at s as in .   What flow rate would make the strength of the cup momentarily constant at s (with , , and unchanged)? Interpret your answer.    Use a linear approximation to estimate the concentration at s.    Explain, using the tree diagram, why the chain rule for has two terms, and what each term means physically.      Solution. (For 1 , set and solve; compare the stream's concentration at that flow rate with the cup's. For 2 , step forward from with the rate you found. For 3 , evaluate each path's term separately, with units and sign, and say which physical effect each one is.)     Blank box in three rows, for the flow rate that keeps the strength constant with its interpretation, for the linear estimate of the concentration at twenty-two seconds, and for the two terms of the chain rule with their meaning.       Chain Rule for Functions of Three Independent Variables   Consider the three-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives , , and ,   2.  , , and are differentiable functions of ,  then the function is a differentiable function of and      Tree diagram for . Each of the three intermediate variables contributes one term to .                  w=f(x,y,z)    x    y    z    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{\\partial f}{\\partial z}    \\frac{dx}{dt}    \\frac{dy}{dt}    \\frac{dz}{dt}                 Pulling an Americano   Some espresso machines make an Americano by adding hot water to the cup while the shot is still pouring. The cup now holds the espresso of together with the added water, so its concentration is where is the mass of dissolved coffee solids in the cup (in grams), is the volume of espresso (in milliliters), and is the volume of added hot water (in milliliters). All three change during the shot, so , and , with in seconds. At s, At s, is the cup getting stronger or weaker, and how fast?   Solution. (Draw the tree for , , , and , and write the chain rule it gives, one term per path, as in . Evaluate and at s with units, and say whether the cup is getting stronger or weaker. Then explain why, as in : factor so that the concentration of everything flowing into the cup appears, and compare it with .)     Blank box in four rows, for the tree diagram with three intermediate variables, for the three-term chain rule, for the concentration and its rate at twenty seconds, and for the interpretation with the factored derivative.       Pulling an Americano, Continued   Use the same data at s as in .   At what rate should the hot water flow to keep the strength of the cup momentarily constant at s (with everything else unchanged)? What happens if the water is turned off?    In this example . Explain why, and use it to redo the computation with the chain rule for two intermediate variables, .      Solution. (For 1 , set and solve for ; then redo the rate with the water off and compare the espresso stream with the cup. For 2 , say what single quantity and enter through, write as a function of two intermediate variables, and check that you get the same rate.)     Blank box in two rows, for the water flow rate that keeps the strength constant together with what happens when the water is off, and for the reduction to two intermediate variables with the recomputed rate.      "
},
{
  "id": "thm-skel-chain-rule-two-intermediate",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#thm-skel-chain-rule-two-intermediate",
  "type": "Theorem",
  "number": "4.4.1",
  "title": "Chain Rule for Functions of Two Independent Variables.",
  "body": " Chain Rule for Functions of Two Independent Variables   Consider the two-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives and ,   2.  and are differentiable functions of ,  then the function is a differentiable function of and    "
},
{
  "id": "fig-skel-cr-tree-two",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#fig-skel-cr-tree-two",
  "type": "Figure",
  "number": "4.4.2",
  "title": "",
  "body": " Tree diagram for . There are two paths from down to , one through and one through , and the chain rule adds one term for each.               w=f(x,y)    x    y    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{dx}{dt}    \\frac{dy}{dt}                 "
},
{
  "id": "subsec-skel-cr-one-independent-4",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#subsec-skel-cr-one-independent-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "dependent intermediate independent "
},
{
  "id": "subsec-skel-cr-one-independent-6",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#subsec-skel-cr-one-independent-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "geometric intuition "
},
{
  "id": "fig-skel-cr-hiker-split",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#fig-skel-cr-hiker-split",
  "type": "Figure",
  "number": "4.4.3",
  "title": "",
  "body": " One movement, two components (a top view with schematic contours). The hiker may walk directly from to ; we imagine going from to and then from to only to separate the two contributions to the change in elevation.             \\text{higher ground}     \\text{east}  \\text{north}         A  B  C  \\text{east: } \\Delta x  \\text{north: } \\Delta y  \\text{actual diagonal motion}               "
},
{
  "id": "fig-skel-cr-hiker-video",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#fig-skel-cr-hiker-video",
  "type": "Figure",
  "number": "4.4.4",
  "title": "",
  "body": " The two-variable chain rule on a hill, in 3D and from above. Two hikers leave together, one walking straight to , the other east to and then north to ; they arrive together and have climbed the same amount. The video then takes the two legs one at a time and lets the step shrink to reach the chain rule.   "
},
{
  "id": "ex-skel-cr-hiker",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-hiker",
  "type": "Example",
  "number": "4.4.5",
  "title": "How Fast Is the Hiker Climbing?",
  "body": " How Fast Is the Hiker Climbing?   At a particular instant, a hiker is walking on a hill whose elevation (in meters) is , with and measured in kilometers east and north, respectively. We do not know a formula for the hill, only its slopes at the hiker's current position, At that same instant the hiker is moving east at km\/h and north at km\/h: How quickly is the hiker's elevation increasing, in meters per hour?          3\\text{ km\/h east}  4\\text{ km\/h north}  \\text{actual direction}              Solution. (Apply , keeping the eastward and northward contributions separate, and check the units. Then compare the hiker's horizontal walking speed with the vertical climbing rate: which one does the question ask for?)     Blank box in three rows, for the chain rule computation of the climbing rate, for the two contributions and the units, and for the horizontal speed compared with the climbing rate.     "
},
{
  "id": "ex-skel-cr-espresso",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-espresso",
  "type": "Example",
  "number": "4.4.6",
  "title": "Pulling an Espresso Shot.",
  "body": " Pulling an Espresso Shot   As an espresso shot pours, coffee solids dissolve into the water and the cup fills. The strength of what is in the cup is its concentration  where is the mass of dissolved coffee solids in the cup (in grams) and is the volume of liquid in the cup (in milliliters). Both change during the shot, so and , with in seconds.   An espresso shot pouring into a glass cup, labelled with m of t and V of t, and a box on the cup asking C of t equals what.   A photograph of an espresso shot pouring from a machine into a clear glass cup. A label pointing at the cup reads , mass of dissolved solids (g) , a second reads , volume of liquid (mL) , and a box on the cup asks ? .    At s, At s, is the cup getting stronger or weaker, and how fast?   Solution. (Draw the tree for , , and , and write the chain rule it gives, one term per path, as in . Evaluate and at s with units, and say whether the cup is getting stronger or weaker. Then explain why: factor so that the ratio appears, say what that ratio measures, and compare it with .)     Blank box in four rows, for the tree diagram, for the chain rule for the rate of change of concentration, for the concentration and its rate at twenty seconds, and for the interpretation with the factored derivative.     "
},
{
  "id": "ex-skel-cr-espresso-practice",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-espresso-practice",
  "type": "Example",
  "number": "4.4.7",
  "title": "Pulling an Espresso Shot, Continued.",
  "body": " Pulling an Espresso Shot, Continued   Use the same data at s as in .   What flow rate would make the strength of the cup momentarily constant at s (with , , and unchanged)? Interpret your answer.    Use a linear approximation to estimate the concentration at s.    Explain, using the tree diagram, why the chain rule for has two terms, and what each term means physically.      Solution. (For 1 , set and solve; compare the stream's concentration at that flow rate with the cup's. For 2 , step forward from with the rate you found. For 3 , evaluate each path's term separately, with units and sign, and say which physical effect each one is.)     Blank box in three rows, for the flow rate that keeps the strength constant with its interpretation, for the linear estimate of the concentration at twenty-two seconds, and for the two terms of the chain rule with their meaning.     "
},
{
  "id": "thm-skel-chain-rule-three-intermediate",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#thm-skel-chain-rule-three-intermediate",
  "type": "Theorem",
  "number": "4.4.8",
  "title": "Chain Rule for Functions of Three Independent Variables.",
  "body": " Chain Rule for Functions of Three Independent Variables   Consider the three-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives , , and ,   2.  , , and are differentiable functions of ,  then the function is a differentiable function of and    "
},
{
  "id": "fig-skel-cr-tree-three",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#fig-skel-cr-tree-three",
  "type": "Figure",
  "number": "4.4.9",
  "title": "",
  "body": " Tree diagram for . Each of the three intermediate variables contributes one term to .                  w=f(x,y,z)    x    y    z    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{\\partial f}{\\partial z}    \\frac{dx}{dt}    \\frac{dy}{dt}    \\frac{dz}{dt}              "
},
{
  "id": "ex-skel-cr-americano",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-americano",
  "type": "Example",
  "number": "4.4.10",
  "title": "Pulling an Americano.",
  "body": " Pulling an Americano   Some espresso machines make an Americano by adding hot water to the cup while the shot is still pouring. The cup now holds the espresso of together with the added water, so its concentration is where is the mass of dissolved coffee solids in the cup (in grams), is the volume of espresso (in milliliters), and is the volume of added hot water (in milliliters). All three change during the shot, so , and , with in seconds. At s, At s, is the cup getting stronger or weaker, and how fast?   Solution. (Draw the tree for , , , and , and write the chain rule it gives, one term per path, as in . Evaluate and at s with units, and say whether the cup is getting stronger or weaker. Then explain why, as in : factor so that the concentration of everything flowing into the cup appears, and compare it with .)     Blank box in four rows, for the tree diagram with three intermediate variables, for the three-term chain rule, for the concentration and its rate at twenty seconds, and for the interpretation with the factored derivative.     "
},
{
  "id": "ex-skel-cr-americano-practice",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-americano-practice",
  "type": "Example",
  "number": "4.4.11",
  "title": "Pulling an Americano, Continued.",
  "body": " Pulling an Americano, Continued   Use the same data at s as in .   At what rate should the hot water flow to keep the strength of the cup momentarily constant at s (with everything else unchanged)? What happens if the water is turned off?    In this example . Explain why, and use it to redo the computation with the chain rule for two intermediate variables, .      Solution. (For 1 , set and solve for ; then redo the rate with the water off and compare the espresso stream with the cup. For 2 , say what single quantity and enter through, write as a function of two intermediate variables, and check that you get the same rate.)     Blank box in two rows, for the water flow rate that keeps the strength constant together with what happens when the water is off, and for the reduction to two intermediate variables with the recomputed rate.     "
},
{
  "id": "subsec-skel-cr-two-independent",
  "level": "1",
  "url": "subsec-skel-cr-two-independent.html",
  "type": "Subsection",
  "number": "4.4.2",
  "title": "Two Independent Variables",
  "body": " Two Independent Variables   Chain Rule for Two Independent and Two Intermediate Variables   Consider the two-variable function . If , , and are differentiable functions, then the partial derivatives of the function are given by      Two readings of the same tree for two independent variables. On the left, the branches leading to give ; on the right, the branches leading to give .                  w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial r}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial r}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial r}               w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial s}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial s}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial s}               Say what changed. (The tree now has two variables at the bottom, so it is read twice. State which branches you follow for each reading, and why the derivatives at the top of the tree became partial derivatives when they were ordinary ones in .)     Blank box in two rows, for how the tree is read twice and for why the derivatives are now partial derivatives.     Two Independent Variables   Consider the function , where and , and evaluate and .   Solution. (Here and are the independent variables. Lay out all six ingredient derivatives first two for , and four for and  then assemble each answer with . Finish by writing everything back in terms of and , so no or is left.)     Blank box in three rows, for the six ingredient derivatives and for each of the two partial derivatives of z.      "
},
{
  "id": "thm-skel-chain-rule-rs",
  "level": "2",
  "url": "subsec-skel-cr-two-independent.html#thm-skel-chain-rule-rs",
  "type": "Theorem",
  "number": "4.4.12",
  "title": "Chain Rule for Two Independent and Two Intermediate Variables.",
  "body": " Chain Rule for Two Independent and Two Intermediate Variables   Consider the two-variable function . If , , and are differentiable functions, then the partial derivatives of the function are given by    "
},
{
  "id": "fig-skel-cr-tree-rs",
  "level": "2",
  "url": "subsec-skel-cr-two-independent.html#fig-skel-cr-tree-rs",
  "type": "Figure",
  "number": "4.4.13",
  "title": "",
  "body": " Two readings of the same tree for two independent variables. On the left, the branches leading to give ; on the right, the branches leading to give .                  w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial r}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial r}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial r}               w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial s}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial s}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial s}              "
},
{
  "id": "ex-skel-cr-exp-sin",
  "level": "2",
  "url": "subsec-skel-cr-two-independent.html#ex-skel-cr-exp-sin",
  "type": "Example",
  "number": "4.4.14",
  "title": "Two Independent Variables.",
  "body": " Two Independent Variables   Consider the function , where and , and evaluate and .   Solution. (Here and are the independent variables. Lay out all six ingredient derivatives first two for , and four for and  then assemble each answer with . Finish by writing everything back in terms of and , so no or is left.)     Blank box in three rows, for the six ingredient derivatives and for each of the two partial derivatives of z.     "
},
{
  "id": "subsec-skel-cr-applications",
  "level": "1",
  "url": "subsec-skel-cr-applications.html",
  "type": "Subsection",
  "number": "4.4.3",
  "title": "More Examples",
  "body": " More Examples   Differentiating Along a Circle   Consider the function , where and . Evaluate .   Solution. (Do it twice. First with : the two partials of are easy, and a double-angle identity tidies the result. Then again by substituting and into first and differentiating the one-variable function that results. The two answers must agree; say what the second method shows about when the chain rule is worth using at all.)     Blank box in three rows, for the chain rule computation, for the same derivative found by substituting first, and for a comment on when each method is preferable.    Geometrically, the constraint , confines the point to the unit circle , so the composition traces a curve on the saddle , as shown in . The derivative is the rate at which the height of that curve changes; check the sign of your answer against the picture at .   The curve traced on the surface as runs around the unit circle . Marked are the points at , , and .    A saddle shaped surface, the graph of z equals x y, shaded blue where it dips below the x y plane and gold where it rises above it. A closed green curve is drawn on the surface, lying above the unit circle in the x y plane, which is drawn in dark purple. Three points on the curve are marked in magenta, red and black, corresponding to t equals zero, t equals pi over four, and t equals pi over two. A legend above the axes names the surface, the circle, the curve and the three marked points.       sets that picture moving. Send the point round the circle with the slider, or jump straight to , and ; the readout carries both the height and the rate . Check the value you computed against the reading at , and note how many times the curve climbs and falls in one trip round the circle your formula for should predict that.     , set moving. Send the point round the circle with the slider, or jump to , and : the legend gives the height of the curve and the rate at which that height is changing, which is the number the chain rule computes.        A Second Application of the Chain Rule   Consider the function , where and . Evaluate .   Solution. (Same routine as before, but here substituting first would be messy, so use . Compute the two partials and the two ordinary derivatives separately before combining, and substitute only at the very end.)     Blank box in three rows, for the four ingredient derivatives, for the assembled derivative, and for its value at t equals pi.       The Temperature Experienced by a Moving Ant   Suppose that the temperature on a metal plate is given by the function with where the temperature is measured in degrees Fahrenheit and and are each measured in feet. Now suppose that an ant is walking on the metal plate in such a way that it walks in a straight line from the point to the point .   Find parametric equations for the ant's coordinates as it walks the line from to .    What can you say about and for every value of ?    Determine the instantaneous rate of change in temperature with respect to that the ant is experiencing at the moment it is halfway from to , using your parametric equations for and . Include units on your answer.      Solution. (For a , parametrize the segment as in ; state the range of and check both endpoints. For b , the answer is a property of straight-line motion say what it is and why. For c , the tree is with in place of ; find the halfway value of first, and do not forget the units, which come from and the unit of .)     Blank box in four rows, for the parametric equations with the range of the parameter, for the observation about the two derivatives, for the rate of change of temperature, and for its value halfway along with units.       Proving an Identity with the Chain Rule   Suppose that , where is a differentiable function. Show that    Solution. (Name the intermediate variables and first, so that , and draw the tree in the box below. Notice that appears under both intermediate variables while and appear under only one each that asymmetry is what makes the identity work. Read the three partial derivatives off your tree, then form each side of the identity and compare.)     Blank box for the reader to draw the tree diagram of the composition.     Blank box in three rows, for the three partial derivatives read off the tree and for each side of the identity.      "
},
{
  "id": "ex-skel-cr-xy-circle",
  "level": "2",
  "url": "subsec-skel-cr-applications.html#ex-skel-cr-xy-circle",
  "type": "Example",
  "number": "4.4.15",
  "title": "Differentiating Along a Circle.",
  "body": " Differentiating Along a Circle   Consider the function , where and . Evaluate .   Solution. (Do it twice. First with : the two partials of are easy, and a double-angle identity tidies the result. Then again by substituting and into first and differentiating the one-variable function that results. The two answers must agree; say what the second method shows about when the chain rule is worth using at all.)     Blank box in three rows, for the chain rule computation, for the same derivative found by substituting first, and for a comment on when each method is preferable.    Geometrically, the constraint , confines the point to the unit circle , so the composition traces a curve on the saddle , as shown in . The derivative is the rate at which the height of that curve changes; check the sign of your answer against the picture at .   The curve traced on the surface as runs around the unit circle . Marked are the points at , , and .    A saddle shaped surface, the graph of z equals x y, shaded blue where it dips below the x y plane and gold where it rises above it. A closed green curve is drawn on the surface, lying above the unit circle in the x y plane, which is drawn in dark purple. Three points on the curve are marked in magenta, red and black, corresponding to t equals zero, t equals pi over four, and t equals pi over two. A legend above the axes names the surface, the circle, the curve and the three marked points.       sets that picture moving. Send the point round the circle with the slider, or jump straight to , and ; the readout carries both the height and the rate . Check the value you computed against the reading at , and note how many times the curve climbs and falls in one trip round the circle your formula for should predict that.     , set moving. Send the point round the circle with the slider, or jump to , and : the legend gives the height of the curve and the rate at which that height is changing, which is the number the chain rule computes.      "
},
{
  "id": "ex-skel-cr-second",
  "level": "2",
  "url": "subsec-skel-cr-applications.html#ex-skel-cr-second",
  "type": "Example",
  "number": "4.4.18",
  "title": "A Second Application of the Chain Rule.",
  "body": " A Second Application of the Chain Rule   Consider the function , where and . Evaluate .   Solution. (Same routine as before, but here substituting first would be messy, so use . Compute the two partials and the two ordinary derivatives separately before combining, and substitute only at the very end.)     Blank box in three rows, for the four ingredient derivatives, for the assembled derivative, and for its value at t equals pi.     "
},
{
  "id": "ex-skel-cr-ant",
  "level": "2",
  "url": "subsec-skel-cr-applications.html#ex-skel-cr-ant",
  "type": "Example",
  "number": "4.4.19",
  "title": "The Temperature Experienced by a Moving Ant.",
  "body": " The Temperature Experienced by a Moving Ant   Suppose that the temperature on a metal plate is given by the function with where the temperature is measured in degrees Fahrenheit and and are each measured in feet. Now suppose that an ant is walking on the metal plate in such a way that it walks in a straight line from the point to the point .   Find parametric equations for the ant's coordinates as it walks the line from to .    What can you say about and for every value of ?    Determine the instantaneous rate of change in temperature with respect to that the ant is experiencing at the moment it is halfway from to , using your parametric equations for and . Include units on your answer.      Solution. (For a , parametrize the segment as in ; state the range of and check both endpoints. For b , the answer is a property of straight-line motion say what it is and why. For c , the tree is with in place of ; find the halfway value of first, and do not forget the units, which come from and the unit of .)     Blank box in four rows, for the parametric equations with the range of the parameter, for the observation about the two derivatives, for the rate of change of temperature, and for its value halfway along with units.     "
},
{
  "id": "ex-skel-cr-identity",
  "level": "2",
  "url": "subsec-skel-cr-applications.html#ex-skel-cr-identity",
  "type": "Example",
  "number": "4.4.20",
  "title": "Proving an Identity with the Chain Rule.",
  "body": " Proving an Identity with the Chain Rule   Suppose that , where is a differentiable function. Show that    Solution. (Name the intermediate variables and first, so that , and draw the tree in the box below. Notice that appears under both intermediate variables while and appear under only one each that asymmetry is what makes the identity work. Read the three partial derivatives off your tree, then form each side of the identity and compare.)     Blank box for the reader to draw the tree diagram of the composition.     Blank box in three rows, for the three partial derivatives read off the tree and for each side of the identity.     "
},
{
  "id": "subsec-skel-dirderiv-definition",
  "level": "1",
  "url": "subsec-skel-dirderiv-definition.html",
  "type": "Subsection",
  "number": "4.5.1",
  "title": "The Definition of the Directional Derivative",
  "body": " The Definition of the Directional Derivative   Directional Derivative   The derivative of at in the direction of the unit vector is the number provided the limit exists. It can alternatively be denoted by .    The geometry behind this definition is best seen in a picture. Starting at the point , we move a distance in the direction of the unit vector to reach a second point, and we compare the values of the surface above the two points. Before exploring the figures, write down where that second point is and what the quotient in measures. (The displacement from is , so read its two components off. Then say what the quotient is the slope of, and what it becomes in the limit. Why must be a unit vector for to be the distance actually travelled?)     Blank box in three rows, for the second point of the definition, for what the difference quotient measures, and for why the direction vector must have length one.    The four figures that follow show the construction from complementary angles: the first lets you explore it in space, the second records the displacement in the -plane, the third animates the secant line rotating onto the tangent line, and the fourth reports the difference quotient itself as shrinks, so that the limit can be watched rather than only read.    Interactive view of the definition of the directional derivative. The point moves the distance from along , and the secant slope approaches as .      The two points and used in the definition of the directional derivative. As , the point slides along the direction back toward .            P_0(x_0,y_0)    P(x_0+su_1,\\,y_0+su_2)    s\\hat{u}    su_1\\hat{\\imath}    su_2\\hat{\\jmath}                   Animation of the definition of the directional derivative. The vertical plane through in the direction cuts the surface in a curve, and the point moves on this plane. The secant line through and has slope , and as it rotates onto the tangent line, whose slope is the directional derivative .      The difference quotient for at , as functions of the direction angle and the step .      Example I   Consider the function , the point , and the unit vector . Use the definition of directional derivative to compute .   Solution.      Blank box in two rows, one for the substitution and expansion of the limit and one for the resulting directional derivative.    The computation has a useful geometric picture. Along the ray through in the direction , the values of are a single-variable function . Write it down, and connect it to what you just computed. (Substitute the same two expressions into , but keep as a variable rather than letting it go to zero. Then say which derivative of your answer above is, and check it by differentiating directly.)     Blank box in two rows, one for the single-variable function along the ray and one for its derivative at zero and what that derivative is.      The secant through and on the surface , rotating onto the tangent line at as , with slope .        The Partial Derivatives Are Directional Derivatives    measures the rate of change of in an arbitrary direction . Two directions are already familiar from and . In this activity you will check that the definition reproduces exactly those two derivatives when points along a coordinate axis. Use only ; nothing beyond the definition is needed.     Take , so that and . Substitute these into and simplify. Which single-variable limit is left, and what is its value?     Blank workspace for substituting the first standard unit vector into the definition.        Repeat the computation with , and state the conclusion.     Blank workspace for the same computation with the second standard unit vector.        Test this on the function of . With and , compute straight from the definition, then compute in the usual way and compare. Compare both with the value found in : which direction climbs fastest, and does that match your intuition about the surface?     Blank box in two rows, one for the two computations of the same derivative and one for the comparison with the diagonal direction.        Finally, take . Show that , and say in a sentence why this is what you should expect.     Blank box in two rows, one for the computation with the reversed direction and one for the reason the sign flips.       Every partial derivative is a directional derivative, so nothing already known about and is lost. What the definition adds is the freedom to point anywhere.    "
},
{
  "id": "def-skel-directional-derivative",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#def-skel-directional-derivative",
  "type": "Definition",
  "number": "4.5.1",
  "title": "Directional Derivative.",
  "body": " Directional Derivative   The derivative of at in the direction of the unit vector is the number provided the limit exists. It can alternatively be denoted by .   "
},
{
  "id": "fig-skel-int-dirderiv-setup-3d",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#fig-skel-int-dirderiv-setup-3d",
  "type": "Figure",
  "number": "4.5.2",
  "title": "",
  "body": " Interactive view of the definition of the directional derivative. The point moves the distance from along , and the secant slope approaches as .   "
},
{
  "id": "fig-skel-dirderiv-setup-prefigure",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#fig-skel-dirderiv-setup-prefigure",
  "type": "Figure",
  "number": "4.5.3",
  "title": "",
  "body": " The two points and used in the definition of the directional derivative. As , the point slides along the direction back toward .            P_0(x_0,y_0)    P(x_0+su_1,\\,y_0+su_2)    s\\hat{u}    su_1\\hat{\\imath}    su_2\\hat{\\jmath}                 "
},
{
  "id": "fig-skel-dirderiv-setup-video",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#fig-skel-dirderiv-setup-video",
  "type": "Figure",
  "number": "4.5.4",
  "title": "",
  "body": " Animation of the definition of the directional derivative. The vertical plane through in the direction cuts the surface in a curve, and the point moves on this plane. The secant line through and has slope , and as it rotates onto the tangent line, whose slope is the directional derivative .   "
},
{
  "id": "fig-skel-int-dirderiv-definition",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#fig-skel-int-dirderiv-definition",
  "type": "Figure",
  "number": "4.5.5",
  "title": "",
  "body": " The difference quotient for at , as functions of the direction angle and the step .   "
},
{
  "id": "ex-skel-dirderiv-definition",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#ex-skel-dirderiv-definition",
  "type": "Example",
  "number": "4.5.6",
  "title": "Example I.",
  "body": " Example I   Consider the function , the point , and the unit vector . Use the definition of directional derivative to compute .   Solution.      Blank box in two rows, one for the substitution and expansion of the limit and one for the resulting directional derivative.    The computation has a useful geometric picture. Along the ray through in the direction , the values of are a single-variable function . Write it down, and connect it to what you just computed. (Substitute the same two expressions into , but keep as a variable rather than letting it go to zero. Then say which derivative of your answer above is, and check it by differentiating directly.)     Blank box in two rows, one for the single-variable function along the ray and one for its derivative at zero and what that derivative is.      The secant through and on the surface , rotating onto the tangent line at as , with slope .      "
},
{
  "id": "activity-skel-dirderiv-partials",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#activity-skel-dirderiv-partials",
  "type": "Activity",
  "number": "4.5.1.1",
  "title": "The Partial Derivatives Are Directional Derivatives.",
  "body": " The Partial Derivatives Are Directional Derivatives    measures the rate of change of in an arbitrary direction . Two directions are already familiar from and . In this activity you will check that the definition reproduces exactly those two derivatives when points along a coordinate axis. Use only ; nothing beyond the definition is needed.     Take , so that and . Substitute these into and simplify. Which single-variable limit is left, and what is its value?     Blank workspace for substituting the first standard unit vector into the definition.        Repeat the computation with , and state the conclusion.     Blank workspace for the same computation with the second standard unit vector.        Test this on the function of . With and , compute straight from the definition, then compute in the usual way and compare. Compare both with the value found in : which direction climbs fastest, and does that match your intuition about the surface?     Blank box in two rows, one for the two computations of the same derivative and one for the comparison with the diagonal direction.        Finally, take . Show that , and say in a sentence why this is what you should expect.     Blank box in two rows, one for the computation with the reversed direction and one for the reason the sign flips.       Every partial derivative is a directional derivative, so nothing already known about and is lost. What the definition adds is the freedom to point anywhere.   "
},
{
  "id": "subsec-skel-gradient-vector",
  "level": "1",
  "url": "subsec-skel-gradient-vector.html",
  "type": "Subsection",
  "number": "4.5.2",
  "title": "The Gradient Vector",
  "body": " The Gradient Vector  Evaluating that limit every time would be painful, and the chain rule removes the need to. Note first that the line through in the direction can be written as   Use that, together with the chain rule, to find a formula for the directional derivative. (This is with in place of , and the dependency diagram is . Differentiate to get the two easy factors, and then recognize the result as a dot product  that last step is the whole point, so write the two vectors out separately.)     Blank box in three rows, for the two derivatives along the line, for the chain rule expression, and for the same expression written as a dot product.     Gradient Vector   The gradient vector of the function at is the vector   The gradient vector and the directional derivative of at in the direction are related via the following dot product:      The chain rule dependency diagram: multiplying down each branch and adding the two products gives .       z=f(x,y)    x    y    s        \\dfrac{\\partial f}{\\partial x}    \\dfrac{\\partial f}{\\partial y}    \\dfrac{dx}{ds}    \\dfrac{dy}{ds}                   The Gradient is Perpendicular to the Level Curves   Let be a differentiable function, and let be the level curve for a constant . At every point of where , the gradient vector is perpendicular to the level curve .    Prove it. (Parametrize as . The one fact you have is that is constant along ; differentiate that statement with respect to and see what the right-hand side becomes. Then recognize the left-hand side as a dot product of two vectors you can name, and say what a vanishing dot product means. Finish by explaining why the velocity vector is tangent to , and where the hypothesis is needed.)     Blank box in four rows, for the constancy of the function along the level curve, for differentiating it, for recognizing the dot product, and for the conclusion.     The gradient meets the level curve at a right angle: it is perpendicular to the velocity vector , which is tangent to .     ce(t) = (2.4*cos(t), 1.6*sin(t))  ci(t) = (1.63*cos(t), 1.09*sin(t))  co(t) = (3.12*cos(t), 2.08*sin(t))           P    \\nabla f    \\mathbf v(t)    C\\colon f=c    f=c+\\Delta c    f=c-\\Delta c                 Checking that the Gradient Meets Level Curves at Right Angles    claims that is perpendicular to the level curve through a point. This activity asks you to verify that claim by hand at one point, and then to test it at many points using the interactive figure that follows.     Let . Find the level curve of through , and give a vector tangent to that curve at .     Blank box in two rows, one for the level curve through the point and one for a tangent vector to it.        Compute and then the dot product of that gradient with your tangent vector. What does the result say?     Blank box in two rows, one for the gradient and the dot product and one for the conclusion.        Repeat the argument at an arbitrary point to show the right angle is not a coincidence of the point .     Blank workspace for repeating the orthogonality check at a general point.        Now drag the red point in to several locations, including points on the axes and points far from the origin. Confirm that the gradient arrow always meets the level curve at a right angle, and describe how the length of the arrow changes as the point moves away from the origin. Can you place the point where the gradient vanishes?    The gradient of at a movable point, shown with the level curve through that point, illustrating that is perpendicular to the level curves.        Blank box in two rows, one for how the gradient's length varies with position and one for the point at which it vanishes.        Example II   Consider the function , the point , and the unit vector . Evaluate the directional derivative and interpret your result.   Solution.      Blank box in three rows, for the gradient and its value at the point, for the directional derivative, and for the geometric interpretation.     The surface cut by the vertical plane , which contains the direction . The intersection is a parabola, and the directional derivative is the slope of its tangent line at the point . The level curve through , the circle , is drawn on the surface at height , with its dashed projection in the -plane.   A paraboloid cut by a vertical plane, with the trace parabola and its tangent line at the point one comma one comma three.   The surface , an upward-opening paraboloid, drawn as a translucent blue surface. A translucent yellow vertical plane passes through the surface above the line in the -plane, where the unit vector is drawn as a blue arrow starting at . The plane meets the surface in a parabola, drawn in solid vermillion, and a green tangent line touches this parabola at the marked point . The slope of this tangent line, measured within the vertical plane, is the directional derivative . A reddish-purple circle on the surface at height marks the level curve , and its dashed projection in the -plane is the circle through the point .        The same slice, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as the direction turns around .       "
},
{
  "id": "def-skel-gradient-vector",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#def-skel-gradient-vector",
  "type": "Definition",
  "number": "4.5.8",
  "title": "Gradient Vector.",
  "body": " Gradient Vector   The gradient vector of the function at is the vector   The gradient vector and the directional derivative of at in the direction are related via the following dot product:    "
},
{
  "id": "fig-skel-chain-rule-tree-prefigure",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#fig-skel-chain-rule-tree-prefigure",
  "type": "Figure",
  "number": "4.5.9",
  "title": "",
  "body": " The chain rule dependency diagram: multiplying down each branch and adding the two products gives .       z=f(x,y)    x    y    s        \\dfrac{\\partial f}{\\partial x}    \\dfrac{\\partial f}{\\partial y}    \\dfrac{dx}{ds}    \\dfrac{dy}{ds}                 "
},
{
  "id": "thm-skel-gradient-perp-level-curve",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#thm-skel-gradient-perp-level-curve",
  "type": "Theorem",
  "number": "4.5.10",
  "title": "The Gradient is Perpendicular to the Level Curves.",
  "body": " The Gradient is Perpendicular to the Level Curves   Let be a differentiable function, and let be the level curve for a constant . At every point of where , the gradient vector is perpendicular to the level curve .   "
},
{
  "id": "fig-skel-gradient-perp-prefigure",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#fig-skel-gradient-perp-prefigure",
  "type": "Figure",
  "number": "4.5.11",
  "title": "",
  "body": " The gradient meets the level curve at a right angle: it is perpendicular to the velocity vector , which is tangent to .     ce(t) = (2.4*cos(t), 1.6*sin(t))  ci(t) = (1.63*cos(t), 1.09*sin(t))  co(t) = (3.12*cos(t), 2.08*sin(t))           P    \\nabla f    \\mathbf v(t)    C\\colon f=c    f=c+\\Delta c    f=c-\\Delta c               "
},
{
  "id": "activity-skel-gradient-perp-check",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#activity-skel-gradient-perp-check",
  "type": "Activity",
  "number": "4.5.2.1",
  "title": "Checking that the Gradient Meets Level Curves at Right Angles.",
  "body": " Checking that the Gradient Meets Level Curves at Right Angles    claims that is perpendicular to the level curve through a point. This activity asks you to verify that claim by hand at one point, and then to test it at many points using the interactive figure that follows.     Let . Find the level curve of through , and give a vector tangent to that curve at .     Blank box in two rows, one for the level curve through the point and one for a tangent vector to it.        Compute and then the dot product of that gradient with your tangent vector. What does the result say?     Blank box in two rows, one for the gradient and the dot product and one for the conclusion.        Repeat the argument at an arbitrary point to show the right angle is not a coincidence of the point .     Blank workspace for repeating the orthogonality check at a general point.        Now drag the red point in to several locations, including points on the axes and points far from the origin. Confirm that the gradient arrow always meets the level curve at a right angle, and describe how the length of the arrow changes as the point moves away from the origin. Can you place the point where the gradient vanishes?    The gradient of at a movable point, shown with the level curve through that point, illustrating that is perpendicular to the level curves.        Blank box in two rows, one for how the gradient's length varies with position and one for the point at which it vanishes.      "
},
{
  "id": "ex-skel-dirderiv-gradient",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#ex-skel-dirderiv-gradient",
  "type": "Example",
  "number": "4.5.13",
  "title": "Example II.",
  "body": " Example II   Consider the function , the point , and the unit vector . Evaluate the directional derivative and interpret your result.   Solution.      Blank box in three rows, for the gradient and its value at the point, for the directional derivative, and for the geometric interpretation.     The surface cut by the vertical plane , which contains the direction . The intersection is a parabola, and the directional derivative is the slope of its tangent line at the point . The level curve through , the circle , is drawn on the surface at height , with its dashed projection in the -plane.   A paraboloid cut by a vertical plane, with the trace parabola and its tangent line at the point one comma one comma three.   The surface , an upward-opening paraboloid, drawn as a translucent blue surface. A translucent yellow vertical plane passes through the surface above the line in the -plane, where the unit vector is drawn as a blue arrow starting at . The plane meets the surface in a parabola, drawn in solid vermillion, and a green tangent line touches this parabola at the marked point . The slope of this tangent line, measured within the vertical plane, is the directional derivative . A reddish-purple circle on the surface at height marks the level curve , and its dashed projection in the -plane is the circle through the point .        The same slice, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as the direction turns around .      "
},
{
  "id": "subsec-skel-dirderiv-properties",
  "level": "1",
  "url": "subsec-skel-dirderiv-properties.html",
  "type": "Subsection",
  "number": "4.5.3",
  "title": "Directions of Fastest Increase, Fastest Decrease, and No Change",
  "body": " Directions of Fastest Increase, Fastest Decrease, and No Change  Rewrite the directional derivative so that the direction enters through a single angle. (Start from and expand the dot product geometrically, as in , with the angle between and . One factor then drops out; say which and why.)     Blank workspace for rewriting the directional derivative in terms of the angle between the gradient and the direction.     The Directional Derivative and the Angle      Only the factor depends on the direction, and it runs over as turns through the circle of directions at . Its three extreme values single out three directions, drawn in . Fill them in.     Blank box in three rows, one for each extreme value of the cosine, giving the corresponding direction and the value of the directional derivative.     Directions around : increases fastest along , decreases fastest along , and does not change in the two directions orthogonal to .            P_0    \\nabla f    \\hat{u}    D_{\\hat{u}}f=0    D_{\\hat{u}}f=0    D_{\\hat{u}} f = \\|\\nabla f\\|\\cos\\theta                  Verifying the Three Special Directions   The three cases above are all consequences of the single formula . In this activity you will derive them yourself and then check your answers against , where can be dragged around the circle of directions.     Beginning with , explain why the dot product can be rewritten as . What would go wrong if were not a unit vector?     Blank box in two rows, one for the rewriting of the dot product and one for what fails without a unit vector.        Treat as fixed and let run over . What are the largest and smallest values of , and at which angles do they occur? For which angles is ?     Blank box in two rows, one for the extreme values with their angles and one for the angles at which the directional derivative vanishes.        Now take at , the function of . Compute and at , write as a function of , and give the three special unit vectors explicitly.     Blank box in three rows, for the gradient and its length, for the directional derivative as a function of the angle, and for the three special unit vectors.        Check your work against the figure below. Drag around the circle and confirm that the meter agrees with your formula at several angles. Then use the three buttons and compare the readings with your answers to the previous task. As you drag, at what angle does the reading change most quickly, and at what angle is it momentarily stationary?    The directional derivative as the unit vector rotates around .        Blank box in two rows, one for the angle at which the reading changes fastest and one for the angle at which it is stationary, with an interpretation.        Example III   Consider the function . Find the directions in which, at the point ,      increases most rapidly,     decreases most rapidly,    there is no change in .      Solution.      Blank box in four rows, for the gradient at the point and for each of the three parts of the question.     Coordinate grid from negative one half to two and a quarter in both directions with the point P nought marked at one comma one, for drawing the level curve and the four special directions.      The same three directions, animated: sweeping between and as turns around .       The same 3D view, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as turns.       "
},
{
  "id": "fig-skel-dirderiv-angle-prefigure",
  "level": "2",
  "url": "subsec-skel-dirderiv-properties.html#fig-skel-dirderiv-angle-prefigure",
  "type": "Figure",
  "number": "4.5.16",
  "title": "",
  "body": " Directions around : increases fastest along , decreases fastest along , and does not change in the two directions orthogonal to .            P_0    \\nabla f    \\hat{u}    D_{\\hat{u}}f=0    D_{\\hat{u}}f=0    D_{\\hat{u}} f = \\|\\nabla f\\|\\cos\\theta                "
},
{
  "id": "activity-skel-verify-cos-theta",
  "level": "2",
  "url": "subsec-skel-dirderiv-properties.html#activity-skel-verify-cos-theta",
  "type": "Activity",
  "number": "4.5.3.1",
  "title": "Verifying the Three Special Directions.",
  "body": " Verifying the Three Special Directions   The three cases above are all consequences of the single formula . In this activity you will derive them yourself and then check your answers against , where can be dragged around the circle of directions.     Beginning with , explain why the dot product can be rewritten as . What would go wrong if were not a unit vector?     Blank box in two rows, one for the rewriting of the dot product and one for what fails without a unit vector.        Treat as fixed and let run over . What are the largest and smallest values of , and at which angles do they occur? For which angles is ?     Blank box in two rows, one for the extreme values with their angles and one for the angles at which the directional derivative vanishes.        Now take at , the function of . Compute and at , write as a function of , and give the three special unit vectors explicitly.     Blank box in three rows, for the gradient and its length, for the directional derivative as a function of the angle, and for the three special unit vectors.        Check your work against the figure below. Drag around the circle and confirm that the meter agrees with your formula at several angles. Then use the three buttons and compare the readings with your answers to the previous task. As you drag, at what angle does the reading change most quickly, and at what angle is it momentarily stationary?    The directional derivative as the unit vector rotates around .        Blank box in two rows, one for the angle at which the reading changes fastest and one for the angle at which it is stationary, with an interpretation.      "
},
{
  "id": "ex-skel-gradient-directions",
  "level": "2",
  "url": "subsec-skel-dirderiv-properties.html#ex-skel-gradient-directions",
  "type": "Example",
  "number": "4.5.18",
  "title": "Example III.",
  "body": " Example III   Consider the function . Find the directions in which, at the point ,      increases most rapidly,     decreases most rapidly,    there is no change in .      Solution.      Blank box in four rows, for the gradient at the point and for each of the three parts of the question.     Coordinate grid from negative one half to two and a quarter in both directions with the point P nought marked at one comma one, for drawing the level curve and the four special directions.      The same three directions, animated: sweeping between and as turns around .       The same 3D view, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as turns.      "
},
{
  "id": "subsec-skel-gradient-summary",
  "level": "1",
  "url": "subsec-skel-gradient-summary.html",
  "type": "Subsection",
  "number": "4.5.4",
  "title": "Summary",
  "body": " Summary  We collect here the main ideas of this section.   A directional derivative viewed together in the plane and in space: the unit vector at in the -plane selects a slice of the surface , and is the slope of the resulting tangent line to that slice.        The directional derivative.  defines as the limit in ; it measures the rate of change of at in the direction of a unit vector . It is computed directly from this limit in .     The gradient vector. Using the chain rule we obtain , which gives the shortcut in . This is applied in .     Fastest increase, fastest decrease, and no change. Writing in shows that increases most rapidly in the direction of , decreases most rapidly in the direction of , and does not change in the directions orthogonal to . These directions are found in .     The gradient is perpendicular to the level curves.  proves that is perpendicular to the level curve through each point. Equivalently, the directions of no change are tangent to the level curve, while the directions of most rapid increase and decrease are perpendicular to it.     "
},
{
  "id": "video-skel-dirderiv-2d-3d",
  "level": "2",
  "url": "subsec-skel-gradient-summary.html#video-skel-dirderiv-2d-3d",
  "type": "Figure",
  "number": "4.5.21",
  "title": "",
  "body": " A directional derivative viewed together in the plane and in space: the unit vector at in the -plane selects a slice of the surface , and is the slope of the resulting tangent line to that slice.   "
},
{
  "id": "subsec-skel-fmv-scalar-fields",
  "level": "1",
  "url": "subsec-skel-fmv-scalar-fields.html",
  "type": "Subsection",
  "number": "4.5.5",
  "title": "*Scalar Fields, Potentials, and the Direction Nature Chooses",
  "body": " *Scalar Fields, Potentials, and the Direction Nature Chooses   Starred section. This one is for the interested reader. It will not be examined.  A scalar field is a rule that assigns a single number to every point of a region: the temperature in a city, the pressure over an ocean, the elevation on a hillside, the concentration of a pollutant in a corridor. A scalar field carries no direction of its own. It is only a number at each location.  Physics, by contrast, is full of quantities that point somewhere: heat flows, forces push, wind blows. These are vector fields . The gradient is what ties them back to scalar fields at least for the conservative fields taken up in MATH 14 at SCU, where the whole vector field is recovered from a single scalar potential by differentiation. Because such fields are so common in nature, the pattern in the table below appears again and again across physics.  When a scalar field governs a physical force or flux, we call the field a potential , and the associated vector quantity is, up to a constant, the negative gradient of that potential.    Setting  Scalar field  Vector quantity  Level curves are    Heat conduction  temperature  heat flux (Fourier's law)  isotherms    Electrostatics  potential  electric field  equipotentials    Mechanics  potential energy  conservative force  contours of constant energy    Meteorology  pressure  pressure-gradient force per unit volume  isobars    The minus sign in each of these laws encodes one physical fact: nature moves downhill . Heat drains from hot to cold, charges move toward low electric potential, a ball rolls toward low gravitational potential energy, air accelerates toward low pressure. So the direction the physics actually selects is the direction of most rapid decrease , which is exactly the case of .  Three consequences carry over unchanged from , and they are worth restating in physical language.      : fastest increase, at the rate . This is the direction heat comes from .     : fastest decrease, at the rate . This is the direction the flux, the force, or the wind actually points.     : no change at all. These directions trace the level curves of the field isotherms, equipotentials, isobars, the contour lines on a topographic map. Since is orthogonal to the level curve through a point, the flux, the force, or the wind always crosses the contours at right angles .      Two Runners in a City Heat Island   On a still summer afternoon the pavement downtown is far hotter than the outlying neighborhoods. Model the surface air temperature, in degrees Fahrenheit, by where and are measured in miles east and north of downtown. The core reaches F, and the outskirts settle near F. Two runners meet at the point .     The first runner is overheating and wants cooler air as quickly as possible. Which direction should she take, and how fast does the temperature fall along it?    The second runner has settled into the temperature at and wants a route on which it never changes at all. What path should she run?      Solution.      Blank box in four rows, for the gradient of the temperature field, for the coolest heading and its rate, for the two directions of no change, and for the closed route that keeps the temperature fixed.    In the animation below, switch between the two runners and check your answers: on the loop the thermometer should hold steady while the gradient arrow stays perpendicular to her heading, and on the escape route the same reading should fall steadily, the path cutting across every isotherm at a right angle.    Two routes from in the field . The highlighted ellipse is the level curve , on which .       "
},
{
  "id": "subsec-skel-fmv-scalar-fields-3",
  "level": "2",
  "url": "subsec-skel-fmv-scalar-fields.html#subsec-skel-fmv-scalar-fields-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "scalar field "
},
{
  "id": "subsec-skel-fmv-scalar-fields-4",
  "level": "2",
  "url": "subsec-skel-fmv-scalar-fields.html#subsec-skel-fmv-scalar-fields-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector fields conservative "
},
{
  "id": "subsec-skel-fmv-scalar-fields-5",
  "level": "2",
  "url": "subsec-skel-fmv-scalar-fields.html#subsec-skel-fmv-scalar-fields-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "potential "
},
{
  "id": "ex-skel-two-runners",
  "level": "2",
  "url": "subsec-skel-fmv-scalar-fields.html#ex-skel-two-runners",
  "type": "Example",
  "number": "4.5.22",
  "title": "Two Runners in a City Heat Island.",
  "body": " Two Runners in a City Heat Island   On a still summer afternoon the pavement downtown is far hotter than the outlying neighborhoods. Model the surface air temperature, in degrees Fahrenheit, by where and are measured in miles east and north of downtown. The core reaches F, and the outskirts settle near F. Two runners meet at the point .     The first runner is overheating and wants cooler air as quickly as possible. Which direction should she take, and how fast does the temperature fall along it?    The second runner has settled into the temperature at and wants a route on which it never changes at all. What path should she run?      Solution.      Blank box in four rows, for the gradient of the temperature field, for the coolest heading and its rate, for the two directions of no change, and for the closed route that keeps the temperature fixed.    In the animation below, switch between the two runners and check your answers: on the loop the thermometer should hold steady while the gradient arrow stays perpendicular to her heading, and on the escape route the same reading should fall steadily, the path cutting across every isotherm at a right angle.    Two routes from in the field . The highlighted ellipse is the level curve , on which .      "
},
{
  "id": "subsec-skel-dirderiv-video-summary",
  "level": "1",
  "url": "subsec-skel-dirderiv-video-summary.html",
  "type": "Subsection",
  "number": "4.5.6",
  "title": "Video Summary",
  "body": " Video Summary  The three videos below recap this section: the first goes from the definition of the directional derivative to the gradient vector, the second shows that the partial derivatives are the directional derivatives in the directions and , and the third uses the gradient to find the directions in which the rate of change is largest, smallest, and zero.   The directional derivative: its definition, its meaning as the slope of a tangent line, and the formula from the chain rule.    What the first video explains:    The definition. Starting at , move a distance along the unit vector to the point . The directional derivative is the limit, as , of the change in from to divided by the distance .     What it measures. The vertical plane through along cuts the surface in a curve. The difference quotient is the slope (rise over run) of the secant line through and ; as the secant line turns onto the tangent line, so is the slope of the tangent line, the rate of change of at in the direction .     The line through and . As changes, runs along the line , , with giving . On this line depends on alone, and its derivative at is the limit in the definition.     The chain rule. With the dependency diagram and , , the chain rule gives one dot product with the gradient vector, and no limit to compute.      The partial derivatives are directional derivatives: taking in the definition gives , and taking gives .    What the second video explains:    One definition, two pictures. The limit definition of is shown for a general unit vector , in the -plane and on the surface , both driven by the direction of and the distance from to .     The direction . When turns onto , and , so : only changes, is held at , and the vertical plane is . The limit that is left is the one that defines the partial derivative, so , and as the secant turns onto the tangent line of the curve cut by that plane.     The direction . When turns onto , and , so , the plane is , and .     Both at once. The two curves and their tangent lines, of slopes and , are shown together on the surface: the partial derivatives are the directional derivatives in the two coordinate directions.      In which directions is the rate of change maximum, minimum, and zero? The answer , shown for at .    What the third video explains:    A reminder of what the number means. On at , the unit vector turns once around ; each direction cuts its own slice of the surface and has its own tangent line, whose slope is .     The question. For which directions is this rate of change maximum, minimum, and zero? The hint is to combine with the definition of the dot product.     The answer. Since , , where is the angle between and ; as turns, only changes.     The example. For at , and . The flat picture and the 3D graph turn together and stop at (maximum, ), (zero), (minimum, ), and on the other side (zero again).     The summary. The maximum value is , in the direction ; the minimum value is , in the direction ; and the rate of change is zero in two directions. The video ends with a question for you: what are these two directions?     "
},
{
  "id": "fig-skel-dirderiv-video-definition-chain-rule",
  "level": "2",
  "url": "subsec-skel-dirderiv-video-summary.html#fig-skel-dirderiv-video-definition-chain-rule",
  "type": "Figure",
  "number": "4.5.24",
  "title": "",
  "body": " The directional derivative: its definition, its meaning as the slope of a tangent line, and the formula from the chain rule.   "
},
{
  "id": "fig-skel-dirderiv-video-partials",
  "level": "2",
  "url": "subsec-skel-dirderiv-video-summary.html#fig-skel-dirderiv-video-partials",
  "type": "Figure",
  "number": "4.5.25",
  "title": "",
  "body": " The partial derivatives are directional derivatives: taking in the definition gives , and taking gives .   "
},
{
  "id": "fig-skel-dirderiv-video-max-min-zero",
  "level": "2",
  "url": "subsec-skel-dirderiv-video-summary.html#fig-skel-dirderiv-video-max-min-zero",
  "type": "Figure",
  "number": "4.5.26",
  "title": "",
  "body": " In which directions is the rate of change maximum, minimum, and zero? The answer , shown for at .   "
},
{
  "id": "subsec-skel-tp-equation",
  "level": "1",
  "url": "subsec-skel-tp-equation.html",
  "type": "Subsection",
  "number": "4.6.1",
  "title": "Equation of the Tangent Plane",
  "body": " Equation of the Tangent Plane  We now derive the equation of the tangent plane to the surface at , where .     Blank workspace for the derivation, with a last row for the equation of the tangent plane.     The Tangent Plane  The equation of the tangent plane to the surface  at is    The three figures below go with the derivation: and show its two steps, and shows the two tangent lines inside the planes and , together with the plane that contains both of them.   The two tangent lines at , each with a direction vector: on the tangent line in the plane and on the tangent line in the plane . The dashed legs show the run and the rise of each vector.   A grey surface with two curves through a magenta point P 0, the tangent line to each curve, and an arrow along each tangent line.  A patch of a surface around the point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 cross at P 0. The teal tangent line to the green curve carries the teal arrow v 1 from P 0, and the dark purple tangent line to the amber curve carries the dark purple arrow v 2 from P 0. Dashed legs show each arrow as a run parallel to an axis, the x axis for v 1 and the y axis for v 2, followed by a vertical rise.      The tangent plane at contains and , and with them the parallelogram they span. The cross product is perpendicular to both vectors, and points the opposite way.   The surface with its pink tangent plane at P 0, the arrows v 1 and v 2 in the plane, and two opposite arrows perpendicular to the plane.  The same patch of the surface and the same point P 0 as in the previous figure, now with the pink tangent plane touching the surface at P 0. The teal arrow v 1 and the dark purple arrow v 2 start at P 0 and lie in the plane, and the parallelogram they span is shaded darker. A black arrow, the cross product v 1 cross v 2, points up from P 0 at a right angle to the plane, with small right-angle marks against v 1 and v 2. A grey arrow, v 2 cross v 1, points from P 0 in the opposite direction, below the plane.      The two vertical planes and cut the surface along the green and amber curves of and , whose tangent lines at have slopes and . The tangent plane at contains both tangent lines.    A grey dome-shaped surface, the graph of z equals f of x y, with the pink tangent plane touching it at the magenta point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 run across the surface through P 0, drawn in the same colors as the two partial derivative figures. The blue tangent line to the green curve at P 0 and the dark red tangent line to the amber curve at P 0 lie inside the tangent plane, and a black arrow, the normal vector n, points away from the plane at P 0, perpendicular to both tangent lines. A legend above the picture names each of these seven elements.      A normal vector to the tangent plane can also be written as a gradient.     Blank workspace, with a last row for the normal vector to the tangent plane.     The Normal Vector  The normal vector to the tangent plane of at is Equivalently, , where and are the direction vectors of the two tangent lines.    rebuilds the picture above one layer at a time, in the order of the derivation: the two slices, each with its tangent line and its direction vector, then the cross product of the two direction vectors, and finally the tangent plane that this normal vector determines.    The construction of , one layer at a time. The plane cuts the surface along the green curve of , whose tangent line at has slope ; the plane cuts it along the amber curve of , whose tangent line has slope . The cross product of their direction vectors and is perpendicular to both, and the tangent plane is the plane through with this normal vector. Swapping the order of the cross product gives .      Everything in can also be explored interactively in the Tangent Plane Explorer , which opens in a new tab. It builds the picture up one layer at a time the surface, the point , the two cutting planes and the curves they cut, the two tangent lines, the tangent plane, and finally  for any of several surfaces. Drag around and rotate the figure to see for yourself that the tangent plane always contains both tangent lines and that always stands at a right angle to it.  Finally, write the parametric equations of the line normal to the surface at .     Blank box for the parametric equations of the normal line to the surface at P nought.     The Normal Line  The parametric equations of the normal line to the surface  at are    "
},
{
  "id": "skel-summary-tp-tangent-plane-2",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#skel-summary-tp-tangent-plane-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangent plane to the surface "
},
{
  "id": "fig-skel-tp-direction-vectors",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#fig-skel-tp-direction-vectors",
  "type": "Figure",
  "number": "4.6.1",
  "title": "",
  "body": " The two tangent lines at , each with a direction vector: on the tangent line in the plane and on the tangent line in the plane . The dashed legs show the run and the rise of each vector.   A grey surface with two curves through a magenta point P 0, the tangent line to each curve, and an arrow along each tangent line.  A patch of a surface around the point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 cross at P 0. The teal tangent line to the green curve carries the teal arrow v 1 from P 0, and the dark purple tangent line to the amber curve carries the dark purple arrow v 2 from P 0. Dashed legs show each arrow as a run parallel to an axis, the x axis for v 1 and the y axis for v 2, followed by a vertical rise.    "
},
{
  "id": "fig-skel-tp-cross-product",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#fig-skel-tp-cross-product",
  "type": "Figure",
  "number": "4.6.2",
  "title": "",
  "body": " The tangent plane at contains and , and with them the parallelogram they span. The cross product is perpendicular to both vectors, and points the opposite way.   The surface with its pink tangent plane at P 0, the arrows v 1 and v 2 in the plane, and two opposite arrows perpendicular to the plane.  The same patch of the surface and the same point P 0 as in the previous figure, now with the pink tangent plane touching the surface at P 0. The teal arrow v 1 and the dark purple arrow v 2 start at P 0 and lie in the plane, and the parallelogram they span is shaded darker. A black arrow, the cross product v 1 cross v 2, points up from P 0 at a right angle to the plane, with small right-angle marks against v 1 and v 2. A grey arrow, v 2 cross v 1, points from P 0 in the opposite direction, below the plane.    "
},
{
  "id": "fig-skel-tp-plane-normal",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#fig-skel-tp-plane-normal",
  "type": "Figure",
  "number": "4.6.3",
  "title": "",
  "body": " The two vertical planes and cut the surface along the green and amber curves of and , whose tangent lines at have slopes and . The tangent plane at contains both tangent lines.    A grey dome-shaped surface, the graph of z equals f of x y, with the pink tangent plane touching it at the magenta point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 run across the surface through P 0, drawn in the same colors as the two partial derivative figures. The blue tangent line to the green curve at P 0 and the dark red tangent line to the amber curve at P 0 lie inside the tangent plane, and a black arrow, the normal vector n, points away from the plane at P 0, perpendicular to both tangent lines. A legend above the picture names each of these seven elements.     "
},
{
  "id": "skel-summary-tp-normal-vector-2",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#skel-summary-tp-normal-vector-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "normal vector to the tangent plane "
},
{
  "id": "fig-skel-tp-plane-interactive",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#fig-skel-tp-plane-interactive",
  "type": "Figure",
  "number": "4.6.4",
  "title": "",
  "body": " The construction of , one layer at a time. The plane cuts the surface along the green curve of , whose tangent line at has slope ; the plane cuts it along the amber curve of , whose tangent line has slope . The cross product of their direction vectors and is perpendicular to both, and the tangent plane is the plane through with this normal vector. Swapping the order of the cross product gives .    "
},
{
  "id": "skel-summary-tp-normal-line-2",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#skel-summary-tp-normal-line-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "normal line to the surface "
},
{
  "id": "subsec-skel-tp-example-paraboloid",
  "level": "1",
  "url": "subsec-skel-tp-example-paraboloid.html",
  "type": "Subsection",
  "number": "4.6.2",
  "title": "Tangent Plane and Normal Line to a Surface",
  "body": " Tangent Plane and Normal Line to a Surface  In the first example, we find the normal line and the tangent plane to a paraboloid at a given point.   Tangent Plane and Normal Line to a Paraboloid   Consider the surface and the point .   Find the equation of the normal line to the surface at .    Find the equation of the tangent plane to the surface at .      A.      Blank workspace, with a last row for the parametric equations of the normal line.     B. (Compare both answers with .)     Blank box for the equation of the tangent plane to the paraboloid at P nought.       The graph of , its tangent plane (green), and its normal line (black) at the point . Compare with what you found.   The paraboloid z equals negative x squared minus y squared with its tangent plane and normal line at the point 1, 1, negative 2.   A downward-opening paraboloid drawn as a blue mesh, the graph of z equals negative x squared minus y squared. A green tangent plane patch touches the surface at the red point P 0 with coordinates 1, 1, negative 2, on the side of the dome. A black line passes through P 0 perpendicular to the plane: the normal line to the surface. Labels beside them name the surface, the point P 0, the tangent plane and the normal line.       works through this computation from the start: it builds the gradient , evaluates it at to get the normal vector, and then draws the normal line and the tangent plane on the surface. Note that the video takes the normal vector in the outward direction, , the opposite of the used above; either choice gives the same normal line and the same tangent plane, since the two vectors differ only by the factor .   Computing the normal vector for . The surface, the point , the gradient computation, the normal vector, the normal line, and the tangent plane are built up in turn, followed by a slow rotation of the finished figure.    The next example puts a tangent plane and its normal vector to work on a rooftop.   A Solar Panel on a Domed Roof   The roof of a pavilion is the dome where points east, points north, is the height, and all three are measured in meters. A flat solar panel is fastened to the roof at , so that it lies in the tangent plane there ( ).   Find the equation of the plane of the panel.    In which compass direction does the panel face, and what is its tilt, that is, the angle it makes with the horizontal?      The domed roof and the solar panel, which lies in the tangent plane at .   A dome with a small flat rectangular panel lying against its south side at the point P 0.   A dome drawn as a grey mesh, highest at its center and falling away in every direction. The x axis is labeled east and the y axis north. A small dark blue rectangle, the solar panel, lies flat against the south side of the dome, a little to the east, touching it at the red point P 0.       A.      Blank workspace, with a last row for the equation of the plane of the panel.     B.      Blank workspace, with two last rows: one for the compass direction the panel faces and one for its tilt.    A fixed solar panel in the northern hemisphere collects the most energy over a year when it faces south and its tilt is close to the latitude, and Santa Clara is at latitude north. Is this a good place on the roof for the panel?     Blank box for saying whether this is a good place on the roof for the panel.      "
},
{
  "id": "ex-skel-tp-paraboloid",
  "level": "2",
  "url": "subsec-skel-tp-example-paraboloid.html#ex-skel-tp-paraboloid",
  "type": "Example",
  "number": "4.6.5",
  "title": "Tangent Plane and Normal Line to a Paraboloid.",
  "body": " Tangent Plane and Normal Line to a Paraboloid   Consider the surface and the point .   Find the equation of the normal line to the surface at .    Find the equation of the tangent plane to the surface at .      A.      Blank workspace, with a last row for the parametric equations of the normal line.     B. (Compare both answers with .)     Blank box for the equation of the tangent plane to the paraboloid at P nought.     "
},
{
  "id": "fig-skel-tp-example-paraboloid",
  "level": "2",
  "url": "subsec-skel-tp-example-paraboloid.html#fig-skel-tp-example-paraboloid",
  "type": "Figure",
  "number": "4.6.6",
  "title": "",
  "body": " The graph of , its tangent plane (green), and its normal line (black) at the point . Compare with what you found.   The paraboloid z equals negative x squared minus y squared with its tangent plane and normal line at the point 1, 1, negative 2.   A downward-opening paraboloid drawn as a blue mesh, the graph of z equals negative x squared minus y squared. A green tangent plane patch touches the surface at the red point P 0 with coordinates 1, 1, negative 2, on the side of the dome. A black line passes through P 0 perpendicular to the plane: the normal line to the surface. Labels beside them name the surface, the point P 0, the tangent plane and the normal line.     "
},
{
  "id": "fig-skel-tp-normal-vector-video",
  "level": "2",
  "url": "subsec-skel-tp-example-paraboloid.html#fig-skel-tp-normal-vector-video",
  "type": "Figure",
  "number": "4.6.7",
  "title": "",
  "body": " Computing the normal vector for . The surface, the point , the gradient computation, the normal vector, the normal line, and the tangent plane are built up in turn, followed by a slow rotation of the finished figure.   "
},
{
  "id": "ex-skel-tp-solar-panel",
  "level": "2",
  "url": "subsec-skel-tp-example-paraboloid.html#ex-skel-tp-solar-panel",
  "type": "Example",
  "number": "4.6.8",
  "title": "A Solar Panel on a Domed Roof.",
  "body": " A Solar Panel on a Domed Roof   The roof of a pavilion is the dome where points east, points north, is the height, and all three are measured in meters. A flat solar panel is fastened to the roof at , so that it lies in the tangent plane there ( ).   Find the equation of the plane of the panel.    In which compass direction does the panel face, and what is its tilt, that is, the angle it makes with the horizontal?      The domed roof and the solar panel, which lies in the tangent plane at .   A dome with a small flat rectangular panel lying against its south side at the point P 0.   A dome drawn as a grey mesh, highest at its center and falling away in every direction. The x axis is labeled east and the y axis north. A small dark blue rectangle, the solar panel, lies flat against the south side of the dome, a little to the east, touching it at the red point P 0.       A.      Blank workspace, with a last row for the equation of the plane of the panel.     B.      Blank workspace, with two last rows: one for the compass direction the panel faces and one for its tilt.    A fixed solar panel in the northern hemisphere collects the most energy over a year when it faces south and its tilt is close to the latitude, and Santa Clara is at latitude north. Is this a good place on the roof for the panel?     Blank box for saying whether this is a good place on the roof for the panel.     "
},
{
  "id": "subsec-skel-tp-change",
  "level": "1",
  "url": "subsec-skel-tp-change.html",
  "type": "Subsection",
  "number": "4.6.3",
  "title": "Estimating the Change in a Particular Direction",
  "body": " Estimating the Change in a Particular Direction  Before turning to functions of two variables, it is worth recalling the analogous idea from single-variable calculus. For a differentiable function , moving a small distance away from a point changes the height of the curve by an amount that can be estimated from the slope : the resulting differential is As shows, this differential closely approximates the actual change in the function, , as long as is small.   The tangent line at approximates near . The differential , found by walking along the tangent line, closely approximates the actual change , found by walking along the curve.   The graph of y equals f of x with its tangent line at x, comparing the differential d f with the actual change delta f over a step d x.   The graph of a curve y equals f of x. At a point x on the curve, a right triangle formed by the tangent line has horizontal leg d x and vertical leg d f, equal to f prime of x times d x. A vertical bracket to the left, labeled delta f, marks the actual rise of the curve, f of x plus d x minus f of x, and brackets to the right show the differential d f equals f prime of x times d x above the baseline height f of x. The curve ends slightly above the tangent line at x plus d x.      The same question arises for a function of two variables. The difference is that near a point in the plane there is no longer a single direction to move in moving away from a point requires both a distance and a direction. Consider the function , a point in its domain, and a unit vector . The question is:    How can we estimate the change in ( ) as a result of moving a small distance ( ) away from in the direction ?    Name the point that this move reaches, and write down the change it causes in the value of .     Blank box in two rows, one for the point reached and one for the resulting change in the value of the function.     The Exact Change  Moving away from by the distance in the direction takes us to and causes the change in the value of the function.    Moving away from by the distance in the direction is the displacement in the -plane. It takes us to the point and causes the change in the value of the function, the difference between the heights of the surface above and above .   A surface above the x y plane, with the displacement from P 0 to P in the plane and the change delta f in the height of the surface.   In the x y plane, a black arrow u d s leaves the blue point P 0 with coordinates x 0, y 0 and ends at the red point P with coordinates x 0 plus u 1 d s, y 0 plus u 2 d s. Its component u 1 d s i along the x axis is drawn in orange and its component u 2 d s j along the y axis in green. Above the plane is a grey surface, the graph of z equals f of x y. Dashed vertical segments rise from P 0 and from P to the surface, where a blue point marks the height f of x 0, y 0 and a red point marks the height of f at P; a black curve on the surface joins them. A dashed horizontal segment carries the first height across to the second vertical segment, and a red double arrow between the two heights is labeled delta f.      Computing exactly means evaluating twice. We now derive an estimate of instead.     Blank workspace, with a last row for the estimate of the change.     The Differential  The rate of change of at in the direction is so the change in over a distance is estimated by The quantity is called the differential of .    Estimating the Change in a Given Direction   Consider the function , the point , and the unit vector . Estimate the change in the value of as a result of moving away from in the direction of by units.   Solution. (Compare with .)     Blank workspace, with a last row for the estimated change in f.       The graph of and the vertical plane that contains the direction . Moving from by along moves the input point (light blue), and the value of climbs along the black intersection curve from (green) to the orange point. The blue line is the tangent line to that curve at the green point.   The paraboloid z equals 1 plus x squared plus y squared cut by the vertical plane y equals x, with the points of the example and the tangent line.   An upward-opening gray paraboloid, the graph of z equals 1 plus x squared plus y squared, cut by a green vertical plane through the line y equals x. The plane meets the surface along a black parabola. On the base plane, a black arrow shows the unit vector u leaving the point 1, 1, 0. Four points are marked and labeled: the input point P 0 at 1, 1, 0 in dark red, the moved input point P in light blue just beyond it, the output point at height f of P 0 equals 3 in green on the curve, and the moved output point at height about 3.29 in orange on the curve; a dashed gray segment joins each input point to its output point. A blue line through the green point is the tangent line to the parabola there.       The curve of plotted against the distance travelled along , together with its tangent line at . The window starts at , past the stretch where the two are indistinguishable, so that the gap between them can be seen. At the blue point is the estimate and the orange point the exact value; compare with what you found.   The value of f along u and its tangent line at P 0, zoomed in around s equals 0.1, where a small gap separates them.   A two dimensional graph zoomed into the neighborhood of the moved point. The horizontal axis is the distance s travelled from P 0 in the direction of u, running from 0.05 to 0.15 rather than from 0, so that the two graphs are far enough apart to be told apart; the vertical axis is z, running from about 3.13 to about 3.46. A black curve is the value of f along u, and a blue dashed line is its tangent line at P 0. The line stays just below the curve and the gap between them widens to the right. At s equals d s equals 0.1, dashed guide lines pick out the two heights: the tangent line reaches the blue point, the estimate 3 plus d f, and the curve reaches the orange point, the exact value of f at the moved point. A bracket labels the gap between the two points as delta f minus d f.       makes the same comparison for every direction and every distance .    The differential against the actual change for at . The vertical plane through along cuts the surface in the white curve. Over the distance , the tangent line to that curve (blue) changes its height by , while the surface itself changes its height by (orange); the pink segment between the two is the error .      "
},
{
  "id": "subsec-skel-tp-change-2",
  "level": "2",
  "url": "subsec-skel-tp-change.html#subsec-skel-tp-change-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differential "
},
{
  "id": "fig-skel-tp-linear-approx-1d",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-linear-approx-1d",
  "type": "Figure",
  "number": "4.6.10",
  "title": "",
  "body": " The tangent line at approximates near . The differential , found by walking along the tangent line, closely approximates the actual change , found by walking along the curve.   The graph of y equals f of x with its tangent line at x, comparing the differential d f with the actual change delta f over a step d x.   The graph of a curve y equals f of x. At a point x on the curve, a right triangle formed by the tangent line has horizontal leg d x and vertical leg d f, equal to f prime of x times d x. A vertical bracket to the left, labeled delta f, marks the actual rise of the curve, f of x plus d x minus f of x, and brackets to the right show the differential d f equals f prime of x times d x above the baseline height f of x. The curve ends slightly above the tangent line at x plus d x.     "
},
{
  "id": "fig-skel-tp-change-schematic",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-change-schematic",
  "type": "Figure",
  "number": "4.6.11",
  "title": "",
  "body": " Moving away from by the distance in the direction is the displacement in the -plane. It takes us to the point and causes the change in the value of the function, the difference between the heights of the surface above and above .   A surface above the x y plane, with the displacement from P 0 to P in the plane and the change delta f in the height of the surface.   In the x y plane, a black arrow u d s leaves the blue point P 0 with coordinates x 0, y 0 and ends at the red point P with coordinates x 0 plus u 1 d s, y 0 plus u 2 d s. Its component u 1 d s i along the x axis is drawn in orange and its component u 2 d s j along the y axis in green. Above the plane is a grey surface, the graph of z equals f of x y. Dashed vertical segments rise from P 0 and from P to the surface, where a blue point marks the height f of x 0, y 0 and a red point marks the height of f at P; a black curve on the surface joins them. A dashed horizontal segment carries the first height across to the second vertical segment, and a red double arrow between the two heights is labeled delta f.     "
},
{
  "id": "skel-summary-tp-df-2",
  "level": "2",
  "url": "subsec-skel-tp-change.html#skel-summary-tp-df-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differential "
},
{
  "id": "ex-skel-tp-change",
  "level": "2",
  "url": "subsec-skel-tp-change.html#ex-skel-tp-change",
  "type": "Example",
  "number": "4.6.12",
  "title": "Estimating the Change in a Given Direction.",
  "body": " Estimating the Change in a Given Direction   Consider the function , the point , and the unit vector . Estimate the change in the value of as a result of moving away from in the direction of by units.   Solution. (Compare with .)     Blank workspace, with a last row for the estimated change in f.     "
},
{
  "id": "fig-skel-tp-example-change",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-example-change",
  "type": "Figure",
  "number": "4.6.13",
  "title": "",
  "body": " The graph of and the vertical plane that contains the direction . Moving from by along moves the input point (light blue), and the value of climbs along the black intersection curve from (green) to the orange point. The blue line is the tangent line to that curve at the green point.   The paraboloid z equals 1 plus x squared plus y squared cut by the vertical plane y equals x, with the points of the example and the tangent line.   An upward-opening gray paraboloid, the graph of z equals 1 plus x squared plus y squared, cut by a green vertical plane through the line y equals x. The plane meets the surface along a black parabola. On the base plane, a black arrow shows the unit vector u leaving the point 1, 1, 0. Four points are marked and labeled: the input point P 0 at 1, 1, 0 in dark red, the moved input point P in light blue just beyond it, the output point at height f of P 0 equals 3 in green on the curve, and the moved output point at height about 3.29 in orange on the curve; a dashed gray segment joins each input point to its output point. A blue line through the green point is the tangent line to the parabola there.     "
},
{
  "id": "fig-skel-tp-example-change-zoom",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-example-change-zoom",
  "type": "Figure",
  "number": "4.6.14",
  "title": "",
  "body": " The curve of plotted against the distance travelled along , together with its tangent line at . The window starts at , past the stretch where the two are indistinguishable, so that the gap between them can be seen. At the blue point is the estimate and the orange point the exact value; compare with what you found.   The value of f along u and its tangent line at P 0, zoomed in around s equals 0.1, where a small gap separates them.   A two dimensional graph zoomed into the neighborhood of the moved point. The horizontal axis is the distance s travelled from P 0 in the direction of u, running from 0.05 to 0.15 rather than from 0, so that the two graphs are far enough apart to be told apart; the vertical axis is z, running from about 3.13 to about 3.46. A black curve is the value of f along u, and a blue dashed line is its tangent line at P 0. The line stays just below the curve and the gap between them widens to the right. At s equals d s equals 0.1, dashed guide lines pick out the two heights: the tangent line reaches the blue point, the estimate 3 plus d f, and the curve reaches the orange point, the exact value of f at the moved point. A bracket labels the gap between the two points as delta f minus d f.     "
},
{
  "id": "fig-skel-tp-change-interactive",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-change-interactive",
  "type": "Figure",
  "number": "4.6.15",
  "title": "",
  "body": " The differential against the actual change for at . The vertical plane through along cuts the surface in the white curve. Over the distance , the tangent line to that curve (blue) changes its height by , while the surface itself changes its height by (orange); the pink segment between the two is the error .    "
},
{
  "id": "subsec-skel-tp-linearization",
  "level": "1",
  "url": "subsec-skel-tp-linearization.html",
  "type": "Subsection",
  "number": "4.6.4",
  "title": "Linearizing <span class=\"process-math\">\\(z = f(x,y)\\)<\/span>",
  "body": " Linearizing  Before generalizing to two variables, recall how a differentiable function is approximated near a point by its tangent line. This line passes through with slope , so it is the graph of the linear function As shows, matches both the value and the slope of at , so its graph hugs the curve nearby.   The tangent line approximates near .    The graph of a curve y equals f of x and its tangent line at the point x0. The tangent line passes through the point P0 with coordinates x0, f of x0, matching both the height and the slope of the curve there.     x0 = 2.5  fx(x) = exp(0.35*x)          x  y   y=f(x)     L(x)   x_0  f(x_0)  P_0              The same idea extends to a function of two variables . Near a point on the surface, the tangent plane plays the role that the tangent line played above, and the single slope is replaced by the two partial derivatives and  one for the rate of change in each coordinate direction. The resulting linear approximation is called the linearization of , defined as follows.    The linearization of a differentiable function at a point is the function The linearized function can be used as an approximation for near .    What is the graph of ?     Blank box for what the graph of the linearization is.     Linear Approximation of a Function   Consider the function . Approximate near the point with a linear function .   Solution.      Blank workspace, with a last row for the linearization.       The graph of and its tangent plane at ; compare with what you found. The view is close in on , where the plane hugs the surface, so that approximates ; farther out the surface curves away from the plane. The arrow at is the normal direction to the surface.    A blue mesh surface, the graph of z equals negative 2 x squared minus 2 x y cubed minus 2 x, seen close up around the point P 0. A flat dark red patch of the tangent plane z equals L of x y cuts through the mesh, touching it at the green point P 0: near P 0 the patch and the surface are indistinguishable, while away from P 0 the surface curves down and away from the flat patch. A long black arrow leaves P 0 at right angles to the patch, showing the normal direction to the surface there. A legend below the picture names the surface, the tangent plane, the point P 0, and the normal direction.      Measurements are never exact, and the linearization tells us how much their errors matter. The next example shows how.   How Tall Is the Tree?   To find the height of a tree, you stand meters from it and a phone app measures the angle of elevation of the treetop, . The top of the tree is then above your eye ( ). But the tape measure is only good to meters and the app to . Use the linearization of at to estimate how far off the computed height could be. Which of the two measurements matters more?   Measuring a tree: the distance to the tree and the angle of elevation of its top give the height of the top above eye level.   A right triangle formed by a horizontal line of length d from an observer to a tree, the height h of the treetop above that line, and the line of sight to the treetop at angle theta.   An observer stands on the left and a tall tree on the right. A dashed horizontal line at eye level runs from the observer to the tree and is labeled d. A line of sight rises from the observer's eye to the top of the tree, making the angle theta with the horizontal line. The height of the treetop above the horizontal line is labeled h.             \\theta       h  d                  Solution.      Blank workspace, with three last rows: one for the linearization, one for how far off the computed height could be, and one for the measurement that matters more.      "
},
{
  "id": "fig-skel-tp-linearization-1d",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#fig-skel-tp-linearization-1d",
  "type": "Figure",
  "number": "4.6.16",
  "title": "",
  "body": " The tangent line approximates near .    The graph of a curve y equals f of x and its tangent line at the point x0. The tangent line passes through the point P0 with coordinates x0, f of x0, matching both the height and the slope of the curve there.     x0 = 2.5  fx(x) = exp(0.35*x)          x  y   y=f(x)     L(x)   x_0  f(x_0)  P_0             "
},
{
  "id": "subsec-skel-tp-linearization-4",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#subsec-skel-tp-linearization-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangent plane linearization "
},
{
  "id": "def-skel-tp-linearization",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#def-skel-tp-linearization",
  "type": "Definition",
  "number": "4.6.17",
  "title": "",
  "body": "  The linearization of a differentiable function at a point is the function The linearized function can be used as an approximation for near .   "
},
{
  "id": "ex-skel-tp-linearization",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#ex-skel-tp-linearization",
  "type": "Example",
  "number": "4.6.18",
  "title": "Linear Approximation of a Function.",
  "body": " Linear Approximation of a Function   Consider the function . Approximate near the point with a linear function .   Solution.      Blank workspace, with a last row for the linearization.     "
},
{
  "id": "fig-skel-tp-example-linearization",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#fig-skel-tp-example-linearization",
  "type": "Figure",
  "number": "4.6.19",
  "title": "",
  "body": " The graph of and its tangent plane at ; compare with what you found. The view is close in on , where the plane hugs the surface, so that approximates ; farther out the surface curves away from the plane. The arrow at is the normal direction to the surface.    A blue mesh surface, the graph of z equals negative 2 x squared minus 2 x y cubed minus 2 x, seen close up around the point P 0. A flat dark red patch of the tangent plane z equals L of x y cuts through the mesh, touching it at the green point P 0: near P 0 the patch and the surface are indistinguishable, while away from P 0 the surface curves down and away from the flat patch. A long black arrow leaves P 0 at right angles to the patch, showing the normal direction to the surface there. A legend below the picture names the surface, the tangent plane, the point P 0, and the normal direction.     "
},
{
  "id": "ex-skel-tp-tree-height",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#ex-skel-tp-tree-height",
  "type": "Example",
  "number": "4.6.20",
  "title": "How Tall Is the Tree?",
  "body": " How Tall Is the Tree?   To find the height of a tree, you stand meters from it and a phone app measures the angle of elevation of the treetop, . The top of the tree is then above your eye ( ). But the tape measure is only good to meters and the app to . Use the linearization of at to estimate how far off the computed height could be. Which of the two measurements matters more?   Measuring a tree: the distance to the tree and the angle of elevation of its top give the height of the top above eye level.   A right triangle formed by a horizontal line of length d from an observer to a tree, the height h of the treetop above that line, and the line of sight to the treetop at angle theta.   An observer stands on the left and a tall tree on the right. A dashed horizontal line at eye level runs from the observer to the tree and is labeled d. A line of sight rises from the observer's eye to the top of the tree, making the angle theta with the horizontal line. The height of the treetop above the horizontal line is labeled h.             \\theta       h  d                  Solution.      Blank workspace, with three last rows: one for the linearization, one for how far off the computed height could be, and one for the measurement that matters more.     "
},
{
  "id": "subsec-skel-tp-video-summary",
  "level": "1",
  "url": "subsec-skel-tp-video-summary.html",
  "type": "Subsection",
  "number": "4.6.5",
  "title": "Video Summary",
  "body": " Video Summary  The two videos below recap this section. They show its derivations in full, so they are best watched after the workspaces above have been filled in.   The equation of the tangent plane to at , the normal vector and the normal line.     The differential against the actual change , and the linearization .    "
},
{
  "id": "fig-skel-tp-video-tangent-plane",
  "level": "2",
  "url": "subsec-skel-tp-video-summary.html#fig-skel-tp-video-tangent-plane",
  "type": "Figure",
  "number": "4.6.22",
  "title": "",
  "body": " The equation of the tangent plane to at , the normal vector and the normal line.   "
},
{
  "id": "fig-skel-tp-video-approximation",
  "level": "2",
  "url": "subsec-skel-tp-video-summary.html#fig-skel-tp-video-approximation",
  "type": "Figure",
  "number": "4.6.23",
  "title": "",
  "body": " The differential against the actual change , and the linearization .   "
},
{
  "id": "subsec-skel-local-extrema",
  "level": "1",
  "url": "subsec-skel-local-extrema.html",
  "type": "Subsection",
  "number": "4.7.1",
  "title": "Local Maximum and Local Minimum",
  "body": " Local Maximum and Local Minimum   Local Maximum and Local Minimum   Let the domain of the function contain the point . Then      is a local minimum if for all the points in an open disk centered at .     is a local maximum if for all the points in an open disk centered at .       Test the definition on two surfaces you already know, and , at the origin.     Blank workspace, with a last row for what each of the two functions has at the origin.     The paraboloid near the origin.     An open disk in the domain of centered at .   An open disk centred at the origin.   An open disk in the x y plane, centered at the origin, drawn with a dashed red boundary and shaded gray. The center point 0, 0 is marked in green.       The paraboloid near the origin.     The trace of the surface in the plane .   A parabola through the origin opening downward.   The parabola z equals negative x squared, opening downward, which is the trace of the surface z equals negative x squared minus y squared in the plane y equals 0. The origin is marked in green.       Theorem I   If has a local maximum or minimum at an interior point of its domain and if the first partial derivatives exist there, then     Check on , and say which way the implication of the theorem runs.     Blank workspace, with a last row for the direction of the implication in the theorem.     Critical Point   An interior point of the domain of a function where both and are zero or where one or both of and do not exist is a critical point of . Note that not every critical point is a local extremum.     A Critical Point Where Both Partial Derivatives Are Zero   Find the critical points of the function .   Solution. (Compare with .)     Blank workspace, with a last row for the critical points of f.       The graph of .   A bowl-shaped surface opening upward above the x y plane.   A gray paraboloid opening upward, the graph of f, drawn over a disc of the x y plane in the first quadrant, with the x, y and z axes.       A Critical Point Where the Partial Derivatives Do Not Exist   Find the critical points of the function .   Solution. (Compare with .)     Blank workspace, with a last row for the critical points of f.       The graph of .   A cone opening upward, standing on its tip at the origin.   A gray cone opening upward with its tip at the origin, the graph of f, with the x, y and z axes.       sets the surfaces of this section beside curves of one variable.   Curves beside the surfaces , , and .    "
},
{
  "id": "def-skel-local-extrema",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#def-skel-local-extrema",
  "type": "Definition",
  "number": "4.7.1",
  "title": "Local Maximum and Local Minimum.",
  "body": " Local Maximum and Local Minimum   Let the domain of the function contain the point . Then      is a local minimum if for all the points in an open disk centered at .     is a local maximum if for all the points in an open disk centered at .      "
},
{
  "id": "fig-skel-local-min-video",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-local-min-video",
  "type": "Figure",
  "number": "4.7.2",
  "title": "",
  "body": " The paraboloid near the origin.   "
},
{
  "id": "fig-skel-local-min-disk",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-local-min-disk",
  "type": "Figure",
  "number": "4.7.3",
  "title": "",
  "body": " An open disk in the domain of centered at .   An open disk centred at the origin.   An open disk in the x y plane, centered at the origin, drawn with a dashed red boundary and shaded gray. The center point 0, 0 is marked in green.     "
},
{
  "id": "fig-skel-local-max-video",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-local-max-video",
  "type": "Figure",
  "number": "4.7.4",
  "title": "",
  "body": " The paraboloid near the origin.   "
},
{
  "id": "fig-skel-local-max-trace",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-local-max-trace",
  "type": "Figure",
  "number": "4.7.5",
  "title": "",
  "body": " The trace of the surface in the plane .   A parabola through the origin opening downward.   The parabola z equals negative x squared, opening downward, which is the trace of the surface z equals negative x squared minus y squared in the plane y equals 0. The origin is marked in green.     "
},
{
  "id": "thm-skel-first-derivative-test",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#thm-skel-first-derivative-test",
  "type": "Theorem",
  "number": "4.7.6",
  "title": "Theorem I.",
  "body": " Theorem I   If has a local maximum or minimum at an interior point of its domain and if the first partial derivatives exist there, then    "
},
{
  "id": "def-skel-critical-point",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#def-skel-critical-point",
  "type": "Definition",
  "number": "4.7.7",
  "title": "Critical Point.",
  "body": " Critical Point   An interior point of the domain of a function where both and are zero or where one or both of and do not exist is a critical point of . Note that not every critical point is a local extremum.   "
},
{
  "id": "ex-skel-critical-point-zero-partials",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#ex-skel-critical-point-zero-partials",
  "type": "Example",
  "number": "4.7.8",
  "title": "A Critical Point Where Both Partial Derivatives Are Zero.",
  "body": " A Critical Point Where Both Partial Derivatives Are Zero   Find the critical points of the function .   Solution. (Compare with .)     Blank workspace, with a last row for the critical points of f.     "
},
{
  "id": "fig-skel-critical-point-zero-partials",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-critical-point-zero-partials",
  "type": "Figure",
  "number": "4.7.9",
  "title": "",
  "body": " The graph of .   A bowl-shaped surface opening upward above the x y plane.   A gray paraboloid opening upward, the graph of f, drawn over a disc of the x y plane in the first quadrant, with the x, y and z axes.     "
},
{
  "id": "ex-skel-critical-point-cone",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#ex-skel-critical-point-cone",
  "type": "Example",
  "number": "4.7.10",
  "title": "A Critical Point Where the Partial Derivatives Do Not Exist.",
  "body": " A Critical Point Where the Partial Derivatives Do Not Exist   Find the critical points of the function .   Solution. (Compare with .)     Blank workspace, with a last row for the critical points of f.     "
},
{
  "id": "fig-skel-critical-point-cone",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-critical-point-cone",
  "type": "Figure",
  "number": "4.7.11",
  "title": "",
  "body": " The graph of .   A cone opening upward, standing on its tip at the origin.   A gray cone opening upward with its tip at the origin, the graph of f, with the x, y and z axes.     "
},
{
  "id": "fig-skel-critical-1d-2d-video",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-critical-1d-2d-video",
  "type": "Figure",
  "number": "4.7.12",
  "title": "",
  "body": " Curves beside the surfaces , , and .   "
},
{
  "id": "subsec-skel-saddle-example",
  "level": "1",
  "url": "subsec-skel-saddle-example.html",
  "type": "Subsection",
  "number": "4.7.2",
  "title": "Saddle Point",
  "body": " Saddle Point   Saddle Point   A differentiable function has a saddle point at a critical point if in every open disk centered at there are domain points where and domain points where . The corresponding point on the surface is called a saddle point of the surface.     Saddle Point   Consider the function   Show that has a saddle point at .   Solution. (Compare with .)     Blank workspace, with a last row for the conclusion.     The hyperbolic paraboloid .     The traces of in the planes (blue) and (red).   Two parabolas through the origin, one opening upward and one opening downward.   Two parabolas through the origin showing the traces of the hyperbolic paraboloid z equals y squared over 3 minus x squared over 3, drawn on one pair of axes: the horizontal axis stands for x or y and the vertical axis is z. The blue parabola opens upward and is the trace in the plane x equals 0. The red parabola opens downward and is the trace in the plane y equals 0. They meet at the origin.        "
},
{
  "id": "def-skel-saddle-point",
  "level": "2",
  "url": "subsec-skel-saddle-example.html#def-skel-saddle-point",
  "type": "Definition",
  "number": "4.7.13",
  "title": "Saddle Point.",
  "body": " Saddle Point   A differentiable function has a saddle point at a critical point if in every open disk centered at there are domain points where and domain points where . The corresponding point on the surface is called a saddle point of the surface.   "
},
{
  "id": "ex-skel-saddle-point",
  "level": "2",
  "url": "subsec-skel-saddle-example.html#ex-skel-saddle-point",
  "type": "Example",
  "number": "4.7.14",
  "title": "Saddle Point.",
  "body": " Saddle Point   Consider the function   Show that has a saddle point at .   Solution. (Compare with .)     Blank workspace, with a last row for the conclusion.     The hyperbolic paraboloid .     The traces of in the planes (blue) and (red).   Two parabolas through the origin, one opening upward and one opening downward.   Two parabolas through the origin showing the traces of the hyperbolic paraboloid z equals y squared over 3 minus x squared over 3, drawn on one pair of axes: the horizontal axis stands for x or y and the vertical axis is z. The blue parabola opens upward and is the trace in the plane x equals 0. The red parabola opens downward and is the trace in the plane y equals 0. They meet at the origin.       "
},
{
  "id": "subsec-skel-second-derivative-test",
  "level": "1",
  "url": "subsec-skel-second-derivative-test.html",
  "type": "Subsection",
  "number": "4.7.3",
  "title": "The Second Derivative Test",
  "body": " The Second Derivative Test   Theorem II (The Second Derivative Test)   Suppose that and its first and second partial derivatives are continuous throughout a disk centered at and that . Then      has a local maximum at if and at .     has a local minimum at if and at .     has a saddle point at if at .     The test is inconclusive at if at . In this case, we must find some other way to determine the behavior of at .       Why the test works is explained at the end of this section, in .  The expression is called the discriminant or the Hessian of , and it is easiest to remember as a determinant:   Before using the test, describe in your own words how it reaches its verdict, and say why may use for both off-diagonal entries.     Blank workspace, with a last row for why the mixed partial derivative appears twice.     Finding Local Extrema and Saddle Points   Find the local maximum and minimum values and saddle points of the function    Solution. (Compare with .)     Blank workspace, with a last row for the local maxima, local minima and saddle points.     Empty coordinate grid from negative one and a half to one and a half in both directions.     The surface .       Shortest Distance to a Plane   Find the shortest distance from the point to the plane .   Solution.      Blank workspace, with a last row for the shortest distance.      "
},
{
  "id": "thm-skel-second-derivative-test",
  "level": "2",
  "url": "subsec-skel-second-derivative-test.html#thm-skel-second-derivative-test",
  "type": "Theorem",
  "number": "4.7.17",
  "title": "Theorem II (The Second Derivative Test).",
  "body": " Theorem II (The Second Derivative Test)   Suppose that and its first and second partial derivatives are continuous throughout a disk centered at and that . Then      has a local maximum at if and at .     has a local minimum at if and at .     has a saddle point at if at .     The test is inconclusive at if at . In this case, we must find some other way to determine the behavior of at .      "
},
{
  "id": "subsec-skel-second-derivative-test-4",
  "level": "2",
  "url": "subsec-skel-second-derivative-test.html#subsec-skel-second-derivative-test-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "discriminant Hessian "
},
{
  "id": "ex-skel-quartic-extrema",
  "level": "2",
  "url": "subsec-skel-second-derivative-test.html#ex-skel-quartic-extrema",
  "type": "Example",
  "number": "4.7.18",
  "title": "Finding Local Extrema and Saddle Points.",
  "body": " Finding Local Extrema and Saddle Points   Find the local maximum and minimum values and saddle points of the function    Solution. (Compare with .)     Blank workspace, with a last row for the local maxima, local minima and saddle points.     Empty coordinate grid from negative one and a half to one and a half in both directions.     The surface .     "
},
{
  "id": "ex-skel-shortest-distance",
  "level": "2",
  "url": "subsec-skel-second-derivative-test.html#ex-skel-shortest-distance",
  "type": "Example",
  "number": "4.7.20",
  "title": "Shortest Distance to a Plane.",
  "body": " Shortest Distance to a Plane   Find the shortest distance from the point to the plane .   Solution.      Blank workspace, with a last row for the shortest distance.     "
},
{
  "id": "subsec-skel-absolute-extrema",
  "level": "1",
  "url": "subsec-skel-absolute-extrema.html",
  "type": "Subsection",
  "number": "4.7.4",
  "title": "Absolute Maximum and Absolute Minimum",
  "body": " Absolute Maximum and Absolute Minimum  In the next example, we will see how to find absolute extrema of a function over a closed bounded region .   Absolute Extrema over a Rectangle   Find the absolute maximum and minimum values of the function on the rectangle    Solution. (Compare with .)     Blank workspace, with a last row for the absolute maximum and minimum values.     The closed bounded rectangle with its four edges , , , and .     The rectangle and its four edges.   A rectangle with its four edges labelled.   The rectangle R in the x y plane, with corners at the origin, 3, 0, 3, 2, and 0, 2, shaded gray. Its four edges are labeled L 1 along the bottom, L 2 along the right, L 3 along the top, and L 4 along the left.       The surface over the rectangle .      "
},
{
  "id": "ex-skel-absolute-extrema",
  "level": "2",
  "url": "subsec-skel-absolute-extrema.html#ex-skel-absolute-extrema",
  "type": "Example",
  "number": "4.7.21",
  "title": "Absolute Extrema over a Rectangle.",
  "body": " Absolute Extrema over a Rectangle   Find the absolute maximum and minimum values of the function on the rectangle    Solution. (Compare with .)     Blank workspace, with a last row for the absolute maximum and minimum values.     The closed bounded rectangle with its four edges , , , and .     The rectangle and its four edges.   A rectangle with its four edges labelled.   The rectangle R in the x y plane, with corners at the origin, 3, 0, 3, 2, and 0, 2, shaded gray. Its four edges are labeled L 1 along the bottom, L 2 along the right, L 3 along the top, and L 4 along the left.       The surface over the rectangle .     "
},
{
  "id": "subsec-skel-equilibrium-stability",
  "level": "1",
  "url": "subsec-skel-equilibrium-stability.html",
  "type": "Subsection",
  "number": "4.7.5",
  "title": "*A Physical Application: Equilibrium and Stability",
  "body": " *A Physical Application: Equilibrium and Stability  Consider a marble that rolls on the surface under the influence of gravity. If we measure heights from the -plane, the potential energy of the marble at the point of the surface is where is the mass of the marble and is the acceleration due to gravity. The marble is in equilibrium at a point where the force along the surface vanishes, which happens exactly where both partial derivatives of the potential energy are zero:   Say what means mathematically, and what the second derivative test then tells you physically.     Blank workspace, with a last row for what the equilibrium points are.     Equilibrium and Stability of a Marble   A marble rests at the origin on each of the following three surfaces:   Show that is an equilibrium point in each case, and determine whether the equilibrium is stable or unstable.   Solution. (Compare with .)     Blank workspace, with a last row for the verdict on each of the three surfaces.     A marble at the origin on each of the three surfaces.    State the general principle these three cases illustrate.     Blank workspace, with a last row for the general principle.     Two cross-sections of the potential energy through an equilibrium point, with the force on a displaced marble.   Two parabolas through the origin with force arrows: toward the origin on one, away from it on the other.   Two cross-sections of the potential energy through an equilibrium point at the origin, where a green marble sits. The blue curve opens upward, with force arrows pointing back toward the equilibrium. The red curve opens downward, with force arrows pointing away from it.        "
},
{
  "id": "subsec-skel-equilibrium-stability-2",
  "level": "2",
  "url": "subsec-skel-equilibrium-stability.html#subsec-skel-equilibrium-stability-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "equilibrium "
},
{
  "id": "ex-skel-marble-stability",
  "level": "2",
  "url": "subsec-skel-equilibrium-stability.html#ex-skel-marble-stability",
  "type": "Example",
  "number": "4.7.25",
  "title": "Equilibrium and Stability of a Marble.",
  "body": " Equilibrium and Stability of a Marble   A marble rests at the origin on each of the following three surfaces:   Show that is an equilibrium point in each case, and determine whether the equilibrium is stable or unstable.   Solution. (Compare with .)     Blank workspace, with a last row for the verdict on each of the three surfaces.     A marble at the origin on each of the three surfaces.    State the general principle these three cases illustrate.     Blank workspace, with a last row for the general principle.     Two cross-sections of the potential energy through an equilibrium point, with the force on a displaced marble.   Two parabolas through the origin with force arrows: toward the origin on one, away from it on the other.   Two cross-sections of the potential energy through an equilibrium point at the origin, where a green marble sits. The blue curve opens upward, with force arrows pointing back toward the equilibrium. The red curve opens downward, with force arrows pointing away from it.       "
},
{
  "id": "subsec-skel-fmv-why-second-derivative-test",
  "level": "1",
  "url": "subsec-skel-fmv-why-second-derivative-test.html",
  "type": "Subsection",
  "number": "4.7.6",
  "title": "Why the Second Derivative Test Works",
  "body": " Why the Second Derivative Test Works  Where do the conditions of come from? The key idea is to take the directional derivative twice . At a critical point every direction looks flat to the first derivative, so we ask the second derivative how the surface curves as we walk away from the point in each direction. The video animates the argument; the equations that appear in it are the ones you will derive below.   Slicing a surface through a critical point in a rotating unit direction .      Slicing the surface in a direction  Suppose has continuous first and second partial derivatives near a critical point , so that . Fix a unit vector and walk away from the critical point along the line through in the direction of . Write down the height of the surface above that line as a single-variable function , the slice of the surface cut by the vertical plane through containing .     Blank workspace, with a last row for the height of the surface along the line.       The first directional derivative  Find and its value at the critical point, and say what that value tells you.     Blank workspace, with a last row for the value of the first derivative of the slice at the critical point.       The second directional derivative  Find the second directional derivative .     Blank workspace, with a last row for the second directional derivative.     The Second Directional Derivative      The number is the curvature of the slice at the critical point. Say what its sign means, and what it must do across all directions at a local minimum, at a local maximum and at a saddle point.     Blank workspace, with a last row for the condition at a local minimum, a local maximum and a saddle point.    Writing turns into a function of the direction angle alone. Write it down, and evaluate it for the three surfaces of .     Blank workspace, with a last row for the second directional derivative on each of the three surfaces.       Completing the square: the discriminant appears  Checking the sign of one direction at a time is impossible; there are infinitely many directions. Instead, assuming , write with a completed square.     Blank workspace, with a last row for the completed square.     The Completed Square      Say which numbers now control the sign of in all directions at once.     Blank workspace, with a last row for the numbers that control the sign in every direction.       Reading off the four cases  Work through the three cases , and from .     Blank box in three labelled rows, one for each case of the sign of the discriminant.    These are precisely conditions (i) (iv) of . One technical remark: the argument above examines only straight-line slices through , which by itself is not quite enough (a function can increase along every line yet fail to have a local minimum). The full proof replaces near by its second-order Taylor expansion; continuity of the second partials guarantees that when the quadratic form keeps its sign uniformly on a small disk around , which upgrades the line-by-line conclusion to a genuine local one.   "
},
{
  "id": "fig-skel-why-sdt-video",
  "level": "2",
  "url": "subsec-skel-fmv-why-second-derivative-test.html#fig-skel-why-sdt-video",
  "type": "Figure",
  "number": "4.7.28",
  "title": "",
  "body": " Slicing a surface through a critical point in a rotating unit direction .   "
},
{
  "id": "skel-par-sdt-slice-2",
  "level": "2",
  "url": "subsec-skel-fmv-why-second-derivative-test.html#skel-par-sdt-slice-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "slice "
},
{
  "id": "skel-par-sdt-second-5",
  "level": "2",
  "url": "subsec-skel-fmv-why-second-derivative-test.html#skel-par-sdt-second-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "curvature of the slice "
},
{
  "id": "subsec-skel-lagrange-method",
  "level": "1",
  "url": "subsec-skel-lagrange-method.html",
  "type": "Subsection",
  "number": "4.8.1",
  "title": "The Method of Lagrange Multipliers",
  "body": " The Method of Lagrange Multipliers   A First Example  Before developing the method, we look at one constrained problem that is simple enough to solve with single-variable calculus. The answer matters less than what the gradients and the level curves do at the extrema: the rest of this subsection explains those two observations and then turns them into a method.   Extrema of on a Hyperbola   Find the local maximum and minimum values of the function subject to the constraint    Solution. (Solve the constraint for , so that along the hyperbola becomes a function of one variable, and find and classify its critical points as in single-variable calculus. Then say whether either extremum is absolute.)     Blank box in four rows: the function written as a function of x alone along the hyperbola, its critical points with their classification, the local extrema of the function on the hyperbola, and whether either one is absolute.       shows the hyperbola, its two extrema, and the level curves of . Two features of this picture are the subject of the rest of this subsection.   The hyperbola and the level curves of , which are the parallel lines ; those with are drawn. The lines and are tangent to the hyperbola at the constrained minimum and at the constrained maximum , the lines cross a branch twice, and the three lines between miss the hyperbola. At both extrema the two gradients are collinear: at they are equal, and are drawn slightly apart so both are visible, and at they point in opposite directions.     hb(t) = (t, 1\/t)                    (1,1)    (-1,-1)    f=3    f=2    f=1    f=0    f=-1    f=-2    f=-3    xy=1    \\nabla f    \\nabla g    \\nabla f    \\nabla g                              , to explore: a point on the hyperbola carries , and the level line of through it.       The same picture in space: over the hyperbola the plane carries two curves, and a horizontal line on the plane touches each of them at its lowest or its highest point.     Read the two features off the figure. (Compute and at each extremum and compare their directions, then do the same at one other point of the hyperbola, say . Finally say what the level lines do to the hyperbola at the extrema, and what the gray level lines do instead.)     Blank box in four rows: the two gradients at the point one comma one, the two gradients at the point negative one comma negative one, the two gradients at one other point of the hyperbola, and how the level lines f equals plus or minus two and the remaining level lines meet the hyperbola.     True or False   Suppose that has a local maximum or a local minimum at a point of the constraint curve , as it does at and in , and that at . Then the level curve of through cannot cross the constraint curve at .    Justify your answer. (Let , and say where and where near the level curve. Then suppose the constraint curve crossed the level curve at , and follow along the constraint curve through . Conclude what the two curves must do to each other at .)     Blank box in three rows for justifying the true or false statement: where the function is larger and smaller on the two sides of its level curve, what would follow along the constraint curve if the two curves crossed, and what the two curves must therefore do at a constrained extremum.      , lifted into space and set moving. The graph of is the plane (red), and over the hyperbola (green) it carries the two light blue curves: we are after the low point of one and the high point of the other. A level line (red) is slid down across the picture. It touches the hyperbola at when , misses it until , and touches it again at . Then a point runs along each branch carrying and : at they line up, and at they point opposite ways, so at both extrema the two gradients are collinear.    Do not read too much into the directions. Whether the gradients point the same way or opposite ways does not tell a minimum from a maximum: the same hyperbola is described by , and writing the constraint that way reverses at every point while changing nothing else. What the two extrema have in common is that the gradients are collinear and that the level curve of is tangent to the constraint curve. We show next that none of this is an accident of the example.     Why the Gradients Must Be Collinear  The set of points satisfying the constraint is a curve in the plane: it is precisely the level curve of of value . We showed in that the gradient of a function is perpendicular to its level curves, so at every point of where , where is a unit vector tangent to at that point. To stay on the curve, any small motion away from the point must be along the tangent direction .  How does change as we move along ? By , the rate of change of in the direction of the unit tangent vector is the directional derivative  shows a point of where this rate is not zero.   A point of the constraint curve that is not a constrained extremum. The gradient is perpendicular to the curve by , but is not: it has a nonzero component (dashed) along the tangent direction , so is still changing as we move along the curve.     c(t) = (1.4*t, 1.1*sin(t))            P    g(x,y)=0    \\hat{T}    \\nabla g    \\nabla f                  Turn the picture into an argument. (Say first why the point drawn in cannot be a constrained extremum what happens to along , and what happens along . Then write what must equal at a point that is a constrained extremum, put it beside , and finish the argument: in the plane, the vectors perpendicular to one nonzero vector all lie on a single line.)     Blank box in three rows: why a point where the rate of change along the curve is nonzero cannot be an extremum, the condition that holds at a constrained extremum, and the conclusion drawn from it together with the perpendicularity of the gradient of g.     Collinear Gradients at a Constrained Extremum  At a constrained local maximum or minimum, a small motion along the curve produces no change in , so Both gradients are then perpendicular to , hence collinear: there exists some number such that     Why the gradients are collinear at a constrained extremum, for any and . The constraint curve is the level curve , so does not change as a point moves along it and , . At a constrained maximum or minimum is stationary along , so , : a tilted would have a shadow on . In the plane only one line through , the normal line, is perpendicular to , so both gradients lie on it: they are collinear, and one is a multiple of the other, . The multiplier is negative when the gradients point opposite ways and positive when they point the same way.     The constraint curve among the level curves of . A point travels along the constraint curve from to carrying the unit tangent (blue) and (red); the shaded band on is the component of along the direction of travel, and the gauge beside the picture reads off the value of . The component is negative and shrinking on the way in, zero at , and positive on the way out, so falls to the constrained minimum and rises again. Since is perpendicular to as well, the two gradients are collinear there, , and the level curve is tangent to the constraint curve.    Suppose we find the set of points satisfying the two equations Then contains the local extrema of subject to the constraint . The same reasoning applies to functions of three variables: there the constraint defines a level surface of , the gradient is perpendicular to that surface, and at a constrained extremum can have no component tangent to the surface, so once again and must be collinear.     Stating the Method   The Method of Lagrange Multipliers   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , and that simultaneously satisfy the equations     The number is called a Lagrange multiplier . The equation is a vector equation, so it holds component by component; together with the constraint it gives three equations in the three unknowns , , and . Notice that we are usually not interested in the value of itself: it is an auxiliary unknown that we eliminate along the way while solving for the coordinates of the candidate points.  Let us try the method at once on the problem that opened this subsection, where we already know the answer.   The Hyperbola, Revisited   Use the method of Lagrange multipliers to find the local extrema of subject to the constraint of .   Solution. (Compute both gradients and read one component at a time. The two component equations give and in terms of ; say why cannot be zero, then finish with the constraint. Compare the points and the multipliers with and , and say what the method did not tell you.)     Blank box in four rows: the two gradients, the component equations of the multiplier condition, the multiplier with the points it gives and the values of the function there, and what the method leaves undecided.       "
},
{
  "id": "ex-skel-lagrange-hyperbola",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#ex-skel-lagrange-hyperbola",
  "type": "Example",
  "number": "4.8.1",
  "title": "Extrema of <span class=\"process-math\">\\(f(x,y) = x + y\\)<\/span> on a Hyperbola.",
  "body": " Extrema of on a Hyperbola   Find the local maximum and minimum values of the function subject to the constraint    Solution. (Solve the constraint for , so that along the hyperbola becomes a function of one variable, and find and classify its critical points as in single-variable calculus. Then say whether either extremum is absolute.)     Blank box in four rows: the function written as a function of x alone along the hyperbola, its critical points with their classification, the local extrema of the function on the hyperbola, and whether either one is absolute.     "
},
{
  "id": "fig-skel-lagrange-hyperbola",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-hyperbola",
  "type": "Figure",
  "number": "4.8.2",
  "title": "",
  "body": " The hyperbola and the level curves of , which are the parallel lines ; those with are drawn. The lines and are tangent to the hyperbola at the constrained minimum and at the constrained maximum , the lines cross a branch twice, and the three lines between miss the hyperbola. At both extrema the two gradients are collinear: at they are equal, and are drawn slightly apart so both are visible, and at they point in opposite directions.     hb(t) = (t, 1\/t)                    (1,1)    (-1,-1)    f=3    f=2    f=1    f=0    f=-1    f=-2    f=-3    xy=1    \\nabla f    \\nabla g    \\nabla f    \\nabla g                          "
},
{
  "id": "fig-skel-int-lagrange-hyperbola-manim",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-int-lagrange-hyperbola-manim",
  "type": "Figure",
  "number": "4.8.3",
  "title": "",
  "body": "  , to explore: a point on the hyperbola carries , and the level line of through it.   "
},
{
  "id": "fig-skel-int-lagrange-hyperbola-3d-manim",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-int-lagrange-hyperbola-3d-manim",
  "type": "Figure",
  "number": "4.8.4",
  "title": "",
  "body": " The same picture in space: over the hyperbola the plane carries two curves, and a horizontal line on the plane touches each of them at its lowest or its highest point.   "
},
{
  "id": "skel-exercise-lagrange-hyperbola-tangent",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#skel-exercise-lagrange-hyperbola-tangent",
  "type": "Checkpoint",
  "number": "4.8.5",
  "title": "True or False.",
  "body": " True or False   Suppose that has a local maximum or a local minimum at a point of the constraint curve , as it does at and in , and that at . Then the level curve of through cannot cross the constraint curve at .   "
},
{
  "id": "fig-skel-lagrange-hyperbola-video",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-hyperbola-video",
  "type": "Figure",
  "number": "4.8.6",
  "title": "",
  "body": "  , lifted into space and set moving. The graph of is the plane (red), and over the hyperbola (green) it carries the two light blue curves: we are after the low point of one and the high point of the other. A level line (red) is slid down across the picture. It touches the hyperbola at when , misses it until , and touches it again at . Then a point runs along each branch carrying and : at they line up, and at they point opposite ways, so at both extrema the two gradients are collinear.   "
},
{
  "id": "fig-skel-lagrange-tangent",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-tangent",
  "type": "Figure",
  "number": "4.8.7",
  "title": "",
  "body": " A point of the constraint curve that is not a constrained extremum. The gradient is perpendicular to the curve by , but is not: it has a nonzero component (dashed) along the tangent direction , so is still changing as we move along the curve.     c(t) = (1.4*t, 1.1*sin(t))            P    g(x,y)=0    \\hat{T}    \\nabla g    \\nabla f                 "
},
{
  "id": "fig-skel-lagrange-perpendicular-video",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-perpendicular-video",
  "type": "Figure",
  "number": "4.8.8",
  "title": "",
  "body": " Why the gradients are collinear at a constrained extremum, for any and . The constraint curve is the level curve , so does not change as a point moves along it and , . At a constrained maximum or minimum is stationary along , so , : a tilted would have a shadow on . In the plane only one line through , the normal line, is perpendicular to , so both gradients lie on it: they are collinear, and one is a multiple of the other, . The multiplier is negative when the gradients point opposite ways and positive when they point the same way.   "
},
{
  "id": "fig-skel-lagrange-collinear-video",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-collinear-video",
  "type": "Figure",
  "number": "4.8.9",
  "title": "",
  "body": " The constraint curve among the level curves of . A point travels along the constraint curve from to carrying the unit tangent (blue) and (red); the shaded band on is the component of along the direction of travel, and the gauge beside the picture reads off the value of . The component is negative and shrinking on the way in, zero at , and positive on the way out, so falls to the constrained minimum and rises again. Since is perpendicular to as well, the two gradients are collinear there, , and the level curve is tangent to the constraint curve.   "
},
{
  "id": "thm-skel-lagrange-multipliers",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#thm-skel-lagrange-multipliers",
  "type": "Theorem",
  "number": "4.8.10",
  "title": "The Method of Lagrange Multipliers.",
  "body": " The Method of Lagrange Multipliers   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , and that simultaneously satisfy the equations    "
},
{
  "id": "subsubsec-skel-lagrange-statement-3",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#subsubsec-skel-lagrange-statement-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Lagrange multiplier "
},
{
  "id": "ex-skel-lagrange-hyperbola-revisited",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#ex-skel-lagrange-hyperbola-revisited",
  "type": "Example",
  "number": "4.8.11",
  "title": "The Hyperbola, Revisited.",
  "body": " The Hyperbola, Revisited   Use the method of Lagrange multipliers to find the local extrema of subject to the constraint of .   Solution. (Compute both gradients and read one component at a time. The two component equations give and in terms of ; say why cannot be zero, then finish with the constraint. Compare the points and the multipliers with and , and say what the method did not tell you.)     Blank box in four rows: the two gradients, the component equations of the multiplier condition, the multiplier with the points it gives and the values of the function there, and what the method leaves undecided.     "
},
{
  "id": "subsec-skel-lagrange-examples",
  "level": "1",
  "url": "subsec-skel-lagrange-examples.html",
  "type": "Subsection",
  "number": "4.8.2",
  "title": "Examples: Functions of Two Variables",
  "body": " Examples: Functions of Two Variables    Extrema on an Ellipse  In the next example, we find the greatest and smallest values of a function whose domain is restricted to a closed curve in the plane, namely an ellipse.   Extrema of on an Ellipse   Find the greatest and smallest values that the function takes over the ellipse    Solution. (First rewrite in the form that requires, then compute both gradients and read the vector equation one component at a time. Substituting one component equation into the other clears and leaves an equation in alone; it has a second root , which must be discarded say why. Finish with the constraint, evaluate at the points you get, and say what makes the largest and smallest of those values the absolute extrema.)     Blank box in five rows: the constraint written in the form g equals zero, the two gradients, the component equations of the multiplier condition, the multiplier together with the points found from the constraint, and the values of the function with the absolute maximum and minimum.       The ellipse and the level curves of . The hyperbolas are tangent to the ellipse at the four extremal points, where . The two gradients are drawn at all four points: at the maxima they point the same way ( ), and at the minima they point in opposite directions ( ). Where they overlap, the two arrows are drawn slightly apart so both are visible.     el(t) = (2.8284*cos(t), 1.4142*sin(t))  h2a(t) = (t, 2\/t)  h2b(t) = (t, -2\/t)  h1a(t) = (t, 1\/t)  h1b(t) = (t, -1\/t)                      (2,1)    (-2,-1)    (-2,1)    (2,-1)    xy=2    xy=-2    xy=1    \\frac{x^2}{8}+\\frac{y^2}{2}=1    \\nabla f    \\nabla g                           The figure is worth checking against the answer. (Pick the point , compute and there, and confirm that one is a multiple of the other with exactly the you found. Then say what the level curves do to the ellipse at the four extremal points, and what the gray level curves do instead.)     Blank box in two rows, one for the two gradients at the point two comma one with the multiplier relating them, and one for how the extremal level curves and the remaining level curves meet the ellipse.     The extrema of on the ellipse (green). Over the ellipse the saddle carries the light blue curve, which rises and falls twice on the way round, and we are after its highest and lowest points. The level curves of (red), the hyperbolas , move away from the axes as grows; the last to touch the ellipse are , at the two maxima, and , at the two minima. At all four points the gradients and line up, : the same way at the maxima ( ) and opposite ways at the minima ( ).       Absolute Extrema on a Circle   Absolute Extrema on a Circle   Find the absolute maximum and minimum of , given the constraint .  Completing the squares shows that so the graph of is a paraboloid with vertex at , and the level curves of are the circles centered at . The constraint is a circle of radius centered at the origin. Restricting to that circle traces a curve on the paraboloid, and we are after the highest and lowest points of that curve.   Solution. (Compute both gradients and read component by component. Here adding the two component equations is what unlocks the system: it factors, and one of the two cases it offers is impossible substitute that value of back and say what goes wrong. The other case plus the constraint gives the points; evaluate there using , and say why these are the absolute extrema.)     Blank box in five rows: the two gradients, the component equations, the equation obtained by adding them together with the case that has to be ruled out, the points found from the constraint, and the values of the function with the absolute extrema.      There is a second, purely geometric route to the same two numbers. (By , on any point of the plane is plus the square of the distance to . Find the points of the constraint circle farthest from and nearest to  the center of that circle is the origin, and sits inside it and recompute the two extreme values from their distances.)     Blank box in two rows, one for the point of the constraint circle farthest from the vertex with its distance and the value of the function there, and one for the nearest point treated the same way.    Note also that in the gradients and point in the same direction at both extrema, but with different multipliers. (Get each one from the component equation .)     Blank box in two rows, one for the value of the multiplier at the constrained minimum and one for its value at the constrained maximum.    The video below animates this picture. The completed-square form shows that, with no constraint, would take its least possible value at the vertex the bottom of the paraboloid. But that vertex lies inside the constraint circle (a distance from the origin), so it is not available to us here: the method of Lagrange multipliers instead locates the highest and lowest points of  along the circle. As the level circles of expand outward from , the first one to reach the constraint circle gives the constrained minimum and the last gives the maximum; at each of these contacts the two circles are tangent and is parallel to .   The extrema of on the constraint circle (green). Over that circle the paraboloid carries the light blue curve, and we are after its highest and lowest points. The level circles of (red), centered at the vertex where , expand until they touch the constraint circle; the first contact is the constrained minimum and the last is the maximum , and at both the gradients and line up, .     The constraint circle and three level curves of , which are circles centered at . The extreme level curves are tangent to the constraint circle, while an intermediate level curve (dashed) crosses it. At each point of tangency .     cc(t) = (2*cos(t), 2*sin(t))  lmin(t) = (1 + 0.5858*cos(t), -1 + 0.5858*sin(t))  lmax(t) = (1 + 3.4142*cos(t), -1 + 3.4142*sin(t))  lmid(t) = (1 + 2*cos(t), -1 + 2*sin(t))                (1,-1)    (-\\sqrt 2,\\sqrt 2)      (\\sqrt 2,-\\sqrt 2)    x^2+y^2=4    f=9+4\\sqrt 2    f=9-4\\sqrt 2    f=7    \\nabla f    \\nabla g    \\nabla f    \\nabla g                           Two Applications  We close the two-variable examples with two problems from outside the classroom: one from a sawmill, and one from the beach that turns out to be a law of optics.   The Strongest Beam Cut from a Log   A sawmill cuts a rectangular beam from a round log inches in diameter. The strength of a beam, that is, the load it can carry before it breaks in bending, is proportional to its width times the square of its depth: where the constant depends only on the wood. What width and depth give the strongest beam?   The end of the log, with the beam cut from it. The corners of the beam lie on the edge of the log, so its diagonal is a diameter.   A circle with a rectangle inscribed in it, of width w and depth h, and a dashed diagonal of length 12 inches.   A circle, the end of a log, with a rectangle inscribed in it, the beam. The rectangle is taller than it is wide: its horizontal side is labeled w and its vertical side h. A dashed diagonal of the rectangle passes through the center of the circle and is labeled 12 inches.             12\\text{ in}  w  h               Solution. (Write the constraint that ties and to the diameter of the log, as suggests, and apply to ; the constant plays no part. Say why the point you find gives the maximum, and compare it with the square beam.)     Blank box in five rows: the constraint, the two gradients, the component equations of the multiplier condition, the width and depth of the beam, and the reason this is the maximum together with a comparison with the square beam.       The Lifeguard's Path and the Law of Refraction   A lifeguard at , standing meters from the water's edge, sees a swimmer in trouble at , which is meters out from the shore and meters down the beach. She runs at speed on the sand and swims at the slower speed . Show that on the fastest route, the angles and that the run and the swim make with the perpendicular to the shoreline satisfy    The fastest route from the lifeguard at to the swimmer at , drawn to scale for , and meters, with and meters per second.   A path from a point A on the sand to a point B in the water, bending at the shoreline, with the angles it makes with the perpendicular to the shoreline.   A horizontal shoreline separates the sand, below, from the water, above. The lifeguard is at the point A on the sand, a distance a from the shoreline, and the swimmer at the point B in the water, a distance b from it. A route runs in a straight line from A to a point P on the shoreline and then in a straight line from P to B. Measured along the shoreline, P is a distance x from the point opposite A and a distance y from the point opposite B. A dashed line through P is perpendicular to the shoreline. The run makes a large angle, theta 1, with it, and the swim a small angle, theta 2.               \\theta_1    \\theta_2    A  B   P  a  b  x  y  \\text{water: speed } v_2  \\text{sand: speed } v_1                    Solution. (Let and be the distances along the shore that she covers while running and while swimming, as in . Write the travel time and the constraint, apply , and read and off the two right triangles of the figure. Say why a fastest route exists.)     Blank box in four rows: the travel time and the constraint, the component equations of the multiplier condition, the sines of the two angles read from the figure, and the conclusion with the reason a fastest route exists.      Since , the condition forces : she should not head straight for the swimmer, but run farther along the sand, where she is fast, and shorten the swim. For the numbers of , solving the condition numerically gives meters. She enters the water only about meters short of the point opposite the swimmer and arrives in seconds, almost seconds sooner than along the straight line from to .  Light obeys the same rule. Passing from air into water, where it travels more slowly, a ray of light follows the path of least time, and the condition of is Snell's law of refraction. It is the reason a straw looks bent in a glass of water.   "
},
{
  "id": "ex-skel-lagrange-ellipse",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#ex-skel-lagrange-ellipse",
  "type": "Example",
  "number": "4.8.12",
  "title": "Extrema of <span class=\"process-math\">\\(f(x,y) = xy\\)<\/span> on an Ellipse.",
  "body": " Extrema of on an Ellipse   Find the greatest and smallest values that the function takes over the ellipse    Solution. (First rewrite in the form that requires, then compute both gradients and read the vector equation one component at a time. Substituting one component equation into the other clears and leaves an equation in alone; it has a second root , which must be discarded say why. Finish with the constraint, evaluate at the points you get, and say what makes the largest and smallest of those values the absolute extrema.)     Blank box in five rows: the constraint written in the form g equals zero, the two gradients, the component equations of the multiplier condition, the multiplier together with the points found from the constraint, and the values of the function with the absolute maximum and minimum.     "
},
{
  "id": "fig-skel-lagrange-ellipse-prefigure",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#fig-skel-lagrange-ellipse-prefigure",
  "type": "Figure",
  "number": "4.8.13",
  "title": "",
  "body": " The ellipse and the level curves of . The hyperbolas are tangent to the ellipse at the four extremal points, where . The two gradients are drawn at all four points: at the maxima they point the same way ( ), and at the minima they point in opposite directions ( ). Where they overlap, the two arrows are drawn slightly apart so both are visible.     el(t) = (2.8284*cos(t), 1.4142*sin(t))  h2a(t) = (t, 2\/t)  h2b(t) = (t, -2\/t)  h1a(t) = (t, 1\/t)  h1b(t) = (t, -1\/t)                      (2,1)    (-2,-1)    (-2,1)    (2,-1)    xy=2    xy=-2    xy=1    \\frac{x^2}{8}+\\frac{y^2}{2}=1    \\nabla f    \\nabla g                          "
},
{
  "id": "fig-skel-lagrange-ellipse-video",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#fig-skel-lagrange-ellipse-video",
  "type": "Figure",
  "number": "4.8.14",
  "title": "",
  "body": " The extrema of on the ellipse (green). Over the ellipse the saddle carries the light blue curve, which rises and falls twice on the way round, and we are after its highest and lowest points. The level curves of (red), the hyperbolas , move away from the axes as grows; the last to touch the ellipse are , at the two maxima, and , at the two minima. At all four points the gradients and line up, : the same way at the maxima ( ) and opposite ways at the minima ( ).   "
},
{
  "id": "ex-skel-lagrange-circle",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#ex-skel-lagrange-circle",
  "type": "Example",
  "number": "4.8.15",
  "title": "Absolute Extrema on a Circle.",
  "body": " Absolute Extrema on a Circle   Find the absolute maximum and minimum of , given the constraint .  Completing the squares shows that so the graph of is a paraboloid with vertex at , and the level curves of are the circles centered at . The constraint is a circle of radius centered at the origin. Restricting to that circle traces a curve on the paraboloid, and we are after the highest and lowest points of that curve.   Solution. (Compute both gradients and read component by component. Here adding the two component equations is what unlocks the system: it factors, and one of the two cases it offers is impossible substitute that value of back and say what goes wrong. The other case plus the constraint gives the points; evaluate there using , and say why these are the absolute extrema.)     Blank box in five rows: the two gradients, the component equations, the equation obtained by adding them together with the case that has to be ruled out, the points found from the constraint, and the values of the function with the absolute extrema.     "
},
{
  "id": "fig-skel-lagrange-circle-video",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#fig-skel-lagrange-circle-video",
  "type": "Figure",
  "number": "4.8.16",
  "title": "",
  "body": " The extrema of on the constraint circle (green). Over that circle the paraboloid carries the light blue curve, and we are after its highest and lowest points. The level circles of (red), centered at the vertex where , expand until they touch the constraint circle; the first contact is the constrained minimum and the last is the maximum , and at both the gradients and line up, .   "
},
{
  "id": "fig-skel-lagrange-circle-prefigure",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#fig-skel-lagrange-circle-prefigure",
  "type": "Figure",
  "number": "4.8.17",
  "title": "",
  "body": " The constraint circle and three level curves of , which are circles centered at . The extreme level curves are tangent to the constraint circle, while an intermediate level curve (dashed) crosses it. At each point of tangency .     cc(t) = (2*cos(t), 2*sin(t))  lmin(t) = (1 + 0.5858*cos(t), -1 + 0.5858*sin(t))  lmax(t) = (1 + 3.4142*cos(t), -1 + 3.4142*sin(t))  lmid(t) = (1 + 2*cos(t), -1 + 2*sin(t))                (1,-1)    (-\\sqrt 2,\\sqrt 2)      (\\sqrt 2,-\\sqrt 2)    x^2+y^2=4    f=9+4\\sqrt 2    f=9-4\\sqrt 2    f=7    \\nabla f    \\nabla g    \\nabla f    \\nabla g                      "
},
{
  "id": "ex-skel-lagrange-beam",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#ex-skel-lagrange-beam",
  "type": "Example",
  "number": "4.8.18",
  "title": "The Strongest Beam Cut from a Log.",
  "body": " The Strongest Beam Cut from a Log   A sawmill cuts a rectangular beam from a round log inches in diameter. The strength of a beam, that is, the load it can carry before it breaks in bending, is proportional to its width times the square of its depth: where the constant depends only on the wood. What width and depth give the strongest beam?   The end of the log, with the beam cut from it. The corners of the beam lie on the edge of the log, so its diagonal is a diameter.   A circle with a rectangle inscribed in it, of width w and depth h, and a dashed diagonal of length 12 inches.   A circle, the end of a log, with a rectangle inscribed in it, the beam. The rectangle is taller than it is wide: its horizontal side is labeled w and its vertical side h. A dashed diagonal of the rectangle passes through the center of the circle and is labeled 12 inches.             12\\text{ in}  w  h               Solution. (Write the constraint that ties and to the diameter of the log, as suggests, and apply to ; the constant plays no part. Say why the point you find gives the maximum, and compare it with the square beam.)     Blank box in five rows: the constraint, the two gradients, the component equations of the multiplier condition, the width and depth of the beam, and the reason this is the maximum together with a comparison with the square beam.     "
},
{
  "id": "ex-skel-lagrange-lifeguard",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#ex-skel-lagrange-lifeguard",
  "type": "Example",
  "number": "4.8.20",
  "title": "The Lifeguard’s Path and the Law of Refraction.",
  "body": " The Lifeguard's Path and the Law of Refraction   A lifeguard at , standing meters from the water's edge, sees a swimmer in trouble at , which is meters out from the shore and meters down the beach. She runs at speed on the sand and swims at the slower speed . Show that on the fastest route, the angles and that the run and the swim make with the perpendicular to the shoreline satisfy    The fastest route from the lifeguard at to the swimmer at , drawn to scale for , and meters, with and meters per second.   A path from a point A on the sand to a point B in the water, bending at the shoreline, with the angles it makes with the perpendicular to the shoreline.   A horizontal shoreline separates the sand, below, from the water, above. The lifeguard is at the point A on the sand, a distance a from the shoreline, and the swimmer at the point B in the water, a distance b from it. A route runs in a straight line from A to a point P on the shoreline and then in a straight line from P to B. Measured along the shoreline, P is a distance x from the point opposite A and a distance y from the point opposite B. A dashed line through P is perpendicular to the shoreline. The run makes a large angle, theta 1, with it, and the swim a small angle, theta 2.               \\theta_1    \\theta_2    A  B   P  a  b  x  y  \\text{water: speed } v_2  \\text{sand: speed } v_1                    Solution. (Let and be the distances along the shore that she covers while running and while swimming, as in . Write the travel time and the constraint, apply , and read and off the two right triangles of the figure. Say why a fastest route exists.)     Blank box in four rows: the travel time and the constraint, the component equations of the multiplier condition, the sines of the two angles read from the figure, and the conclusion with the reason a fastest route exists.     "
},
{
  "id": "subsubsec-skel-lagrange-applications-6",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#subsubsec-skel-lagrange-applications-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Snell's law "
},
{
  "id": "subsec-skel-lagrange-three-variables",
  "level": "1",
  "url": "subsec-skel-lagrange-three-variables.html",
  "type": "Subsection",
  "number": "4.8.3",
  "title": "Examples: Functions of Three Variables",
  "body": " Examples: Functions of Three Variables   The method works the same way for functions of three variables, with the variable added. Why it works is explained at the end of : the constraint is then a level surface of , is perpendicular to it, and at a constrained extremum has no component tangent to it. The same reasoning, for any number of variables, is at the end of this section, in .   The Method of Lagrange Multipliers in Three Variables   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , , and that simultaneously satisfy the equations     The vector equation now has three components, so together with the constraint it gives four equations in the four unknowns , , , and .     Shortest Distance to a Plane  This problem has come up twice before. In we found the shortest distance from a point to a plane by substituting the equation of the plane into the distance function and minimizing the resulting function of two variables with the second derivative test. And gives the distance from a point to a plane directly, by projecting onto the normal vector of the plane, in the formula . In the next example we solve the same problem with Lagrange multipliers, and then once more using the normal vector to the plane.   Shortest Distance to a Plane, Revisited   Find the shortest distance from the point to the plane .   Solution. (Minimize the square of the distance rather than the distance itself, and say why that is legitimate. Write the plane as , take both gradients, and solve the three component equations for , and in terms of ; the constraint then pins down in one line. Report the closest point and the distance.)     Blank box in four rows: the function to minimize together with the constraint function, the two gradients, the coordinates in terms of the multiplier followed by the value of the multiplier, and the closest point with the resulting distance.       A schematic, edge-on view of the plane and the point . The shortest segment from to the plane is along the normal vector ; the dashed segments, which reach the plane in any other direction, are longer.              P_0(1,0,-2)    P\\left(\\frac{11}{6},\\frac{5}{3},-\\frac{7}{6}\\right)    x+2y+z=4    d=\\frac{5}{6}\\sqrt{6}    \\mathbf n=\\hat{\\imath}+2\\,\\hat{\\jmath}+\\hat{k}                    Another solution, using the normal to the plane. ( says that the shortest segment meets the plane at a right angle, so is parallel to the normal vector of the plane read off the coefficients. Write that parallelism with a scalar, substitute into the equation of the plane, and check that you land on the same point as before.)     Blank box in three rows: the normal vector with the parallelism condition on the segment, the substitution into the equation of the plane, and the resulting point and distance.    The two solutions are more closely related than they look. (Write at the closest point in terms of , and in terms of . Then say in one sentence what the Lagrange condition is asserting geometrically.)     Blank box for writing the two gradients at the closest point in geometric terms and stating what the collinearity condition means there.       Minimizing the Cost of a Box   Minimizing the cost of a box   A jewelry box is to be constructed of material that costs $1 per square inch for the bottom, $2 per square inch for the sides, and $5 per square inch for the top. If the total volume is to be , what dimensions will minimize the total cost of construction?   The box with dimensions , , : bottom and top of area , and sides of areas and .   A rectangular box with its edges labeled x, y and z.  A rectangular box drawn in three dimensions, with the horizontal edges of the base labeled x and y and the vertical edge labeled z. On the web page the box can be turned by dragging it.        Solution. (Write the total cost of the six faces as  the bottom and the top both have area but carry different prices and the volume requirement as . Set up the Lagrange system; multiplying its three equations by , , respectively makes every right-hand side , so the left-hand sides can be compared in pairs. Finish with the constraint and report the three dimensions.)     Blank box in four rows: the total cost function together with the volume constraint, the three equations of the Lagrange system, the relations obtained by comparing them in pairs, and the substitution into the constraint with the resulting dimensions.     "
},
{
  "id": "thm-skel-lagrange-three-variables",
  "level": "2",
  "url": "subsec-skel-lagrange-three-variables.html#thm-skel-lagrange-three-variables",
  "type": "Theorem",
  "number": "4.8.22",
  "title": "The Method of Lagrange Multipliers in Three Variables.",
  "body": " The Method of Lagrange Multipliers in Three Variables   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , , and that simultaneously satisfy the equations    "
},
{
  "id": "ex-skel-lagrange-distance",
  "level": "2",
  "url": "subsec-skel-lagrange-three-variables.html#ex-skel-lagrange-distance",
  "type": "Example",
  "number": "4.8.23",
  "title": "Shortest Distance to a Plane, Revisited.",
  "body": " Shortest Distance to a Plane, Revisited   Find the shortest distance from the point to the plane .   Solution. (Minimize the square of the distance rather than the distance itself, and say why that is legitimate. Write the plane as , take both gradients, and solve the three component equations for , and in terms of ; the constraint then pins down in one line. Report the closest point and the distance.)     Blank box in four rows: the function to minimize together with the constraint function, the two gradients, the coordinates in terms of the multiplier followed by the value of the multiplier, and the closest point with the resulting distance.     "
},
{
  "id": "fig-skel-lagrange-plane-prefigure",
  "level": "2",
  "url": "subsec-skel-lagrange-three-variables.html#fig-skel-lagrange-plane-prefigure",
  "type": "Figure",
  "number": "4.8.24",
  "title": "",
  "body": " A schematic, edge-on view of the plane and the point . The shortest segment from to the plane is along the normal vector ; the dashed segments, which reach the plane in any other direction, are longer.              P_0(1,0,-2)    P\\left(\\frac{11}{6},\\frac{5}{3},-\\frac{7}{6}\\right)    x+2y+z=4    d=\\frac{5}{6}\\sqrt{6}    \\mathbf n=\\hat{\\imath}+2\\,\\hat{\\jmath}+\\hat{k}                  "
},
{
  "id": "exer-skel-jewelry-box",
  "level": "2",
  "url": "subsec-skel-lagrange-three-variables.html#exer-skel-jewelry-box",
  "type": "Checkpoint",
  "number": "4.8.25",
  "title": "Minimizing the cost of a box.",
  "body": " Minimizing the cost of a box   A jewelry box is to be constructed of material that costs $1 per square inch for the bottom, $2 per square inch for the sides, and $5 per square inch for the top. If the total volume is to be , what dimensions will minimize the total cost of construction?   The box with dimensions , , : bottom and top of area , and sides of areas and .   A rectangular box with its edges labeled x, y and z.  A rectangular box drawn in three dimensions, with the horizontal edges of the base labeled x and y and the vertical edge labeled z. On the web page the box can be turned by dragging it.      "
},
{
  "id": "subsec-skel-lagrange-functions-n-variables",
  "level": "1",
  "url": "subsec-skel-lagrange-functions-n-variables.html",
  "type": "Subsection",
  "number": "4.8.4",
  "title": "*Functions of <span class=\"process-math\">\\(n\\)<\/span> Variables",
  "body": " *Functions of Variables    The Method in Variables  Nothing in the reasoning behind depended on the inputs being two or three numbers. The constraint still describes a set of points on which we are allowed to move; is still perpendicular to that set; and at a constrained extremum still cannot be changing along any direction we are allowed to move in, so can have no component tangent to the constraint set. As before, the only way for a vector to be perpendicular to every allowed direction is for it to point along . So the method reads the same way for any number of variables.   The Method of Lagrange Multipliers in Variables   Let and be differentiable functions of the variables . To find the local maximum and minimum values of subject to the constraint , find the values of and that simultaneously satisfy the equations     Here the gradient has components, and likewise for . Reading one component at a time turns it into which together with is a system of equations in the unknowns . For and this is exactly and . The bookkeeping grows, but the strategy does not: eliminate , solve for the candidate points, and then compare the values of there.  One habit does need adjusting. In and the constraint curve was closed and bounded, so the Extreme Value Theorem guaranteed in advance that the absolute maximum and minimum existed and were among the candidate points. In variables a constraint set is often unbounded, and then no such guarantee comes for free: after solving the system we must argue separately that the point we found really is the extremum we are after. The example below does exactly that.     An Inequality Between Two Means  Our last application of the method is not an optimization problem at first sight: it is an inequality, valid for any number of positive numbers, which turns into a constrained optimization problem as soon as the right quantity is held fixed. For positive numbers , the harmonic mean and the geometric mean You are not expected to have met these averages before, and nothing later in the course depends on them. The arithmetic mean  is the ordinary average. The geometric mean  is the number that, repeated times, has the same product : for it is the side of a square with the same area as an -by- rectangle, and it is the right average for growth factors, since an investment that grows by factors in successive years grows in total as though it had grown by the constant factor each year. The harmonic mean  is the reciprocal of the average of the reciprocals, and it is the right average for rates: drive one mile at mph and the next at mph and your average speed over the two miles is the harmonic mean mph, not the arithmetic mean mph. are The example below proves that always, with equality exactly when all the numbers are the same. If you are curious about where these two averages come from, and about what the inequality amounts to for two numbers, where it can be both checked by hand and seen in a picture, read after the example; it is optional.   The Harmonic Mean Never Exceeds the Geometric Mean   Let and let be positive real numbers. Use the method of Lagrange multipliers to prove that that is, , with equality if and only if .  The difficulty is that both sides vary at once. The remedy is to hold the right-hand side still: depends on the numbers only through their product, so it is constant on each surface where that product is constant. Write for that product, fix a constant , and work on on which at every single point.   Proof. (Say why proving the claim on one such proves it for every list of positive numbers. Then turn maximize into a minimization: for a quantity you should name, and is positive, so the two problems have the same solution. State the constrained problem you are about to solve.)     Blank box in three rows: why working on a single constant product surface suffices, the quantity whose reciprocal gives the harmonic mean together with the reason maximizing one minimizes the other, and the statement of the constrained problem.     The minimum exists, and the method can find it. (Two ways of drifting to the edge of have to be ruled out: one coordinate going to , and one going to infinity remember that the product is pinned at , so the second drags another coordinate along with it. Show that grows without bound in both cases. Then compute , simplify each entry using , and check that it is never on .)     Blank box in two rows, one for the behavior of the sum of reciprocals near the two kinds of boundary and the conclusion that a minimum is attained, and one for the gradient of the constraint function on the surface with the reason it never vanishes.     Solving the system. (Apply to and . Differentiating with respect to leaves the product of all the other factors; multiplying the resulting equation through by restores the missing factor and leaves one spare copy of , so the whole product appears. Note what would say, rule it out, and then solve for . The answer does not depend on  that is the point so use the constraint to pin down the common value.)     Blank box in four rows: the k th component equation of the multiplier condition, the same equation cleared of fractions, the argument ruling out a zero multiplier together with the solution for each coordinate, and the single Lagrange point on the surface.     Finishing. (Evaluate at that point and turn it into a value of ; compare with . Then explain why every other point of gives a strictly larger , and so a strictly smaller  there is only one Lagrange point. Finally, say which an arbitrary list of positive numbers lies on, and read off together with its equality case.)     Blank box in three rows: the values of the sum of reciprocals and of the harmonic mean at the Lagrange point, the reason every other point of the surface gives a strict inequality, and the final statement of the claim with its equality case.      One last observation costs nothing and doubles the yield. (Apply not to the numbers themselves but to their reciprocals . Work out what the harmonic mean and the geometric mean of the are in terms of the arithmetic mean and the geometric mean of the , then invert the resulting inequality both sides are positive, so the direction flips.)     Blank box in two rows, one for the harmonic and geometric means of the reciprocals expressed through the means of the original numbers, and one for the inequality that follows.     The Three Means  Applying to the reciprocals gives the celebrated inequality between the geometric and arithmetic means, again with equality exactly when all the are equal. Together with the example this establishes the full chain for any number of positive numbers the general form of what shows for two.    For the Curious: the Two-Variable Case and a Picture  This remark is optional, and nothing later in the course depends on it. It is here for the reader curious about what the inequality just proved actually says. For two numbers it can be checked with nothing but algebra and, better, read off a single picture, along with the arithmetic mean for good measure.  For no calculus is needed at all. Write the two positive numbers as and . Then and since and we may multiply and divide freely without reversing the inequality: where the third line divides through by , using . The last line is true for every choice of and , and it is an equality exactly when , that is, when .  The third line of that chain is worth a second look. It says , so for two numbers the statement is the very same statement as , where is the arithmetic mean. The two-variable case therefore carries the whole chain on its own, without any appeal to .  All three means can be read off a single picture, and the geometric mean is the interesting one. It comes from a fact about right triangles: the altitude drawn from the right angle to the hypotenuse is the geometric mean of the two pieces into which it cuts the hypotenuse. In the right angle is at , the altitude has length , and it splits the hypotenuse into pieces of lengths and . The two small triangles and are both similar to the whole triangle , hence to each other, so matching the short leg of one against the long leg of the other gives   Now lay the two lengths and end to end and draw the semicircle having the resulting segment as its diameter, as in . The radius is , drawn vertically at the center . Any triangle inscribed in a semicircle has a right angle at the point on the arc, so the vertical segment erected where meets is precisely the altitude of : its length is . Finally drop a perpendicular from to the radius , meeting it at . Applying a second time, now to the right triangle with its right angle at , gives , so The chain is now visible rather than computed: because a leg of the right triangle cannot exceed its hypotenuse, and for the same reason in the right triangle . Both become equalities exactly when coincides with , that is, when .    The altitude from the right angle of a right triangle is the geometric mean of the two pieces of the hypotenuse. Here the right angle is at , the altitude has length , and it cuts the hypotenuse into pieces of lengths and ; the similar triangles and give .     A=(0,0)  B=(5,0)  C=(4,2)  D=(4,0)         A  B  C  D   a    b    h=\\sqrt{ab}                     The three means of and in one picture. The semicircle has the segment of length as its diameter, so its radius is the arithmetic mean , drawn in red at the center . The vertical segment erected where meets is the altitude of the inscribed right triangle, so its length is the geometric mean , drawn in blue. The perpendicular from to the radius cuts off the piece , whose length is the harmonic mean , drawn in purple. Since a leg of a right triangle is never longer than its hypotenuse, .     P=(0,0)  Q=(5,0)  O=(2.5,0)  D=(4,0)  C=(4,2)  M=(3.04,0.72)  T=(2.5,2.5)                    C  M   O    D    a    b    A    G    H                        "
},
{
  "id": "thm-skel-lagrange-n-variables",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#thm-skel-lagrange-n-variables",
  "type": "Theorem",
  "number": "4.8.27",
  "title": "The Method of Lagrange Multipliers in <span class=\"process-math\">\\(n\\)<\/span> Variables.",
  "body": " The Method of Lagrange Multipliers in Variables   Let and be differentiable functions of the variables . To find the local maximum and minimum values of subject to the constraint , find the values of and that simultaneously satisfy the equations    "
},
{
  "id": "subsubsec-skel-lagrange-hm-gm-2",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#subsubsec-skel-lagrange-hm-gm-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "harmonic mean geometric mean arithmetic mean geometric mean harmonic mean "
},
{
  "id": "ex-skel-lagrange-hm-gm",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#ex-skel-lagrange-hm-gm",
  "type": "Example",
  "number": "4.8.28",
  "title": "The Harmonic Mean Never Exceeds the Geometric Mean.",
  "body": " The Harmonic Mean Never Exceeds the Geometric Mean   Let and let be positive real numbers. Use the method of Lagrange multipliers to prove that that is, , with equality if and only if .  The difficulty is that both sides vary at once. The remedy is to hold the right-hand side still: depends on the numbers only through their product, so it is constant on each surface where that product is constant. Write for that product, fix a constant , and work on on which at every single point.   Proof. (Say why proving the claim on one such proves it for every list of positive numbers. Then turn maximize into a minimization: for a quantity you should name, and is positive, so the two problems have the same solution. State the constrained problem you are about to solve.)     Blank box in three rows: why working on a single constant product surface suffices, the quantity whose reciprocal gives the harmonic mean together with the reason maximizing one minimizes the other, and the statement of the constrained problem.     The minimum exists, and the method can find it. (Two ways of drifting to the edge of have to be ruled out: one coordinate going to , and one going to infinity remember that the product is pinned at , so the second drags another coordinate along with it. Show that grows without bound in both cases. Then compute , simplify each entry using , and check that it is never on .)     Blank box in two rows, one for the behavior of the sum of reciprocals near the two kinds of boundary and the conclusion that a minimum is attained, and one for the gradient of the constraint function on the surface with the reason it never vanishes.     Solving the system. (Apply to and . Differentiating with respect to leaves the product of all the other factors; multiplying the resulting equation through by restores the missing factor and leaves one spare copy of , so the whole product appears. Note what would say, rule it out, and then solve for . The answer does not depend on  that is the point so use the constraint to pin down the common value.)     Blank box in four rows: the k th component equation of the multiplier condition, the same equation cleared of fractions, the argument ruling out a zero multiplier together with the solution for each coordinate, and the single Lagrange point on the surface.     Finishing. (Evaluate at that point and turn it into a value of ; compare with . Then explain why every other point of gives a strictly larger , and so a strictly smaller  there is only one Lagrange point. Finally, say which an arbitrary list of positive numbers lies on, and read off together with its equality case.)     Blank box in three rows: the values of the sum of reciprocals and of the harmonic mean at the Lagrange point, the reason every other point of the surface gives a strict inequality, and the final statement of the claim with its equality case.     "
},
{
  "id": "remark-skel-hm-gm-two-variables",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#remark-skel-hm-gm-two-variables",
  "type": "Remark",
  "number": "4.8.29",
  "title": "For the Curious: the Two-Variable Case and a Picture.",
  "body": " For the Curious: the Two-Variable Case and a Picture  This remark is optional, and nothing later in the course depends on it. It is here for the reader curious about what the inequality just proved actually says. For two numbers it can be checked with nothing but algebra and, better, read off a single picture, along with the arithmetic mean for good measure.  For no calculus is needed at all. Write the two positive numbers as and . Then and since and we may multiply and divide freely without reversing the inequality: where the third line divides through by , using . The last line is true for every choice of and , and it is an equality exactly when , that is, when .  The third line of that chain is worth a second look. It says , so for two numbers the statement is the very same statement as , where is the arithmetic mean. The two-variable case therefore carries the whole chain on its own, without any appeal to .  All three means can be read off a single picture, and the geometric mean is the interesting one. It comes from a fact about right triangles: the altitude drawn from the right angle to the hypotenuse is the geometric mean of the two pieces into which it cuts the hypotenuse. In the right angle is at , the altitude has length , and it splits the hypotenuse into pieces of lengths and . The two small triangles and are both similar to the whole triangle , hence to each other, so matching the short leg of one against the long leg of the other gives   Now lay the two lengths and end to end and draw the semicircle having the resulting segment as its diameter, as in . The radius is , drawn vertically at the center . Any triangle inscribed in a semicircle has a right angle at the point on the arc, so the vertical segment erected where meets is precisely the altitude of : its length is . Finally drop a perpendicular from to the radius , meeting it at . Applying a second time, now to the right triangle with its right angle at , gives , so The chain is now visible rather than computed: because a leg of the right triangle cannot exceed its hypotenuse, and for the same reason in the right triangle . Both become equalities exactly when coincides with , that is, when .  "
},
{
  "id": "fig-skel-hm-gm-altitude",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#fig-skel-hm-gm-altitude",
  "type": "Figure",
  "number": "4.8.30",
  "title": "",
  "body": " The altitude from the right angle of a right triangle is the geometric mean of the two pieces of the hypotenuse. Here the right angle is at , the altitude has length , and it cuts the hypotenuse into pieces of lengths and ; the similar triangles and give .     A=(0,0)  B=(5,0)  C=(4,2)  D=(4,0)         A  B  C  D   a    b    h=\\sqrt{ab}                   "
},
{
  "id": "fig-skel-hm-gm-semicircle",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#fig-skel-hm-gm-semicircle",
  "type": "Figure",
  "number": "4.8.31",
  "title": "",
  "body": " The three means of and in one picture. The semicircle has the segment of length as its diameter, so its radius is the arithmetic mean , drawn in red at the center . The vertical segment erected where meets is the altitude of the inscribed right triangle, so its length is the geometric mean , drawn in blue. The perpendicular from to the radius cuts off the piece , whose length is the harmonic mean , drawn in purple. Since a leg of a right triangle is never longer than its hypotenuse, .     P=(0,0)  Q=(5,0)  O=(2.5,0)  D=(4,0)  C=(4,2)  M=(3.04,0.72)  T=(2.5,2.5)                    C  M   O    D    a    b    A    G    H                      "
},
{
  "id": "worksheet-assignment-1",
  "level": "1",
  "url": "worksheet-assignment-1.html",
  "type": "Worksheet",
  "number": "5.1",
  "title": "Assignment 1",
  "body": " Assignment 1   These problems exercise the hyperbolic identities, the derivatives of the hyperbolic functions and the inverse hyperbolic functions. If you would like to review the material first, see .     Show that , for all real numbers .       Compute .       Simplify .       Solve the equation for .       Following the method of , show that the inverse hyperbolic tangent is given by        Use the substitution to calculate and then use to write your answer with a logarithm. Hint:  , and .     "
},
{
  "id": "rw22-1",
  "level": "2",
  "url": "worksheet-assignment-1.html#rw22-1",
  "type": "Worksheet Exercise",
  "number": "5.1.1",
  "title": "",
  "body": "  Show that , for all real numbers .    "
},
{
  "id": "pp-1",
  "level": "2",
  "url": "worksheet-assignment-1.html#pp-1",
  "type": "Worksheet Exercise",
  "number": "5.1.2",
  "title": "",
  "body": "  Compute .    "
},
{
  "id": "pp-2",
  "level": "2",
  "url": "worksheet-assignment-1.html#pp-2",
  "type": "Worksheet Exercise",
  "number": "5.1.3",
  "title": "",
  "body": "  Simplify .    "
},
{
  "id": "ex-hyp-solve-equation",
  "level": "2",
  "url": "worksheet-assignment-1.html#ex-hyp-solve-equation",
  "type": "Worksheet Exercise",
  "number": "5.1.4",
  "title": "",
  "body": "  Solve the equation for .    "
},
{
  "id": "ex-hyp-arctanh",
  "level": "2",
  "url": "worksheet-assignment-1.html#ex-hyp-arctanh",
  "type": "Worksheet Exercise",
  "number": "5.1.5",
  "title": "",
  "body": "  Following the method of , show that the inverse hyperbolic tangent is given by     "
},
{
  "id": "ex-hyp-arctanh-integral",
  "level": "2",
  "url": "worksheet-assignment-1.html#ex-hyp-arctanh-integral",
  "type": "Worksheet Exercise",
  "number": "5.1.6",
  "title": "",
  "body": "  Use the substitution to calculate and then use to write your answer with a logarithm. Hint:  , and .    "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
