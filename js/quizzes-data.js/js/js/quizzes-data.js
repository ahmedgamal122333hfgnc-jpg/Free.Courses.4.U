/* Quick-check questions for the in-site player.
   Two short questions per lesson, keyed by the lesson's YouTube id.
   They test the ideas each lecture is built around; they are not exam
   questions and they never decide whether a lesson counts as watched.
   Shape: { courseId: { lessonId: [ { q, a: [three answers], c: index of the right one } ] } } */
window.FC_QUIZZES = {
  "1": {
    "gR8QvFmNuLE": [
      { q: "Which language is used throughout CS50's Introduction to AI?", a: ["Python", "C", "Java"], c: 0 },
      { q: "What is a search problem in AI?", a: ["Finding a sequence of actions from a start state to a goal", "Sorting a list of numbers", "Storing data in a table"], c: 0 }
    ],
    "WbzNRTTrX0g": [
      { q: "Which search explores level by level, closest states first?", a: ["Breadth-first search", "Depth-first search", "Greedy best-first search"], c: 0 },
      { q: "What does alpha-beta pruning do in minimax?", a: ["Skips branches that cannot change the decision, with the same result", "Makes the computer play randomly", "Doubles the number of states explored"], c: 0 }
    ],
    "HWQLez87vqM": [
      { q: "What does a knowledge base store?", a: ["Sentences in logic that express facts and rules", "A list of video files", "Only numeric tables"], c: 0 },
      { q: "What does it mean for the knowledge base to entail a sentence?", a: ["The sentence is true in every model where the knowledge base is true", "The sentence is written in the knowledge base", "The sentence is the longest one in the base"], c: 0 }
    ],
    "D8RRq3TbtHU": [
      { q: "What does Bayes' rule give you?", a: ["A probability updated from a prior and new evidence", "A sorted list of outcomes", "A single certain answer"], c: 0 },
      { q: "In a Bayesian network, what does an arrow from A to B mean?", a: ["B depends on A", "A and B are unrelated", "B always causes A"], c: 0 }
    ],
    "qK46ET1xk2A": [
      { q: "What is the goal of a local search algorithm?", a: ["Improve a state by moving to a neighbour state", "Try every possible state in order", "Shuffle the data until it sorts itself"], c: 0 },
      { q: "Why does simulated annealing sometimes accept a worse move?", a: ["To escape a local maximum early on", "Because it cannot compare states", "To make the run longer"], c: 0 }
    ],
    "-g0iJjnO2_w": [
      { q: "What is supervised learning?", a: ["Learning from examples that come with the right answer", "Learning with no data at all", "Learning only from rewards"], c: 0 },
      { q: "In reinforcement learning, what tells the agent how it is doing?", a: ["A reward signal from the environment", "A labelled dataset", "A list of rules written by hand"], c: 0 }
    ],
    "J1QD9hLDEDY": [
      { q: "What does an activation function add to a neural network?", a: ["Non-linearity, so it can learn complex patterns", "Extra memory", "A database connection"], c: 0 },
      { q: "How does gradient descent train a network?", a: ["It adjusts the weights to lower a loss function", "It deletes the weakest neurons", "It sorts the training data"], c: 0 }
    ],
    "QAZc9xsQNjQ": [
      { q: "What does a language model assign probabilities to?", a: ["Sequences of words or tokens", "Colours in an image", "Rows in a spreadsheet"], c: 0 },
      { q: "How does an n-gram model differ from a neural language model?", a: ["It counts fixed-length word sequences instead of learning representations", "It needs no training text", "It cannot predict the next word"], c: 0 }
    ]
  },
  "101": {
    "h6lqxDwUmJQ": [
      { q: "Which language does CS50x start with?", a: ["C", "Python", "JavaScript"], c: 0 },
      { q: "What is an algorithm?", a: ["A step-by-step procedure for solving a problem", "A programming language", "A type of computer"], c: 0 }
    ],
    "2WtPyqwTLKM": [
      { q: "In Scratch, what is a sprite?", a: ["An object on the stage that you can program", "A saved file", "A kind of loop"], c: 0 },
      { q: "What is an event block for?", a: ["Starting a script when something happens, like the green flag being clicked", "Changing the background colour only", "Stopping the program for ever"], c: 0 }
    ],
    "89cbCbWrM4U": [
      { q: "Which function does every C program start from?", a: ["main", "start", "init"], c: 0 },
      { q: "What does a compiler do?", a: ["Turns source code into machine code the computer runs", "Runs the program line by line", "Edits your text for you"], c: 0 }
    ],
    "Y8qnryVy5sQ": [
      { q: "In C, what is a string?", a: ["An array of chars ending with a null terminator", "A number with decimals", "A single character"], c: 0 },
      { q: "Where does the first element of a C array sit?", a: ["Index 0", "Index 1", "Index -1"], c: 0 }
    ],
    "iCx3zwK8Ms8": [
      { q: "Which sort repeatedly swaps neighbouring elements that are out of order?", a: ["Bubble sort", "Merge sort", "Binary search"], c: 0 },
      { q: "Which search needs a sorted array and halves the range each step?", a: ["Binary search", "Linear search", "Bubble sort"], c: 0 }
    ],
    "kcRdFGbzR1I": [
      { q: "What does malloc return if it cannot give you memory?", a: ["NULL", "Zero bytes", "A new file"], c: 0 },
      { q: "What does a pointer hold?", a: ["The address of a value in memory", "A copy of the value", "The length of an array"], c: 0 }
    ],
    "aV8LlSmd1E8": [
      { q: "What does each node in a linked list hold?", a: ["A value and a pointer to the next node", "Only a number", "A whole table of rows"], c: 0 },
      { q: "What is a hash table's average lookup time?", a: ["Constant time, O(1)", "Linear time, O(n)", "Quadratic time, O(n squared)"], c: 0 }
    ],
    "0eNc5lJfZFM": [
      { q: "How does Python mark a block of code?", a: ["Indentation", "Curly braces", "The word begin"], c: 0 },
      { q: "What does a list comprehension do?", a: ["Builds a list from an iterable in one expression", "Sorts a list in place", "Deletes duplicates from a list"], c: 0 }
    ],
    "1HuD2ryeOLg": [
      { q: "What is a large language model trained to predict?", a: ["The next token in a sequence", "The colour of the next pixel", "The length of the prompt"], c: 0 },
      { q: "What does the prompt do?", a: ["It is the input that conditions the model's answer", "It trains the model from scratch", "It stores the answer in a database"], c: 0 }
    ],
    "ZA25WHO62ZA": [
      { q: "Which SQL keyword reads rows from a table?", a: ["SELECT", "INSERT", "UPDATE"], c: 0 },
      { q: "What does a JOIN do?", a: ["Combines rows from two tables on a related column", "Deletes a table", "Sorts a table"], c: 0 }
    ],
    "xiWUL3M9D8c": [
      { q: "What does CSS control?", a: ["How the page looks: layout, colour, type", "What is stored on the server", "Which users can sign in"], c: 0 },
      { q: "What makes a page respond to clicks and typing?", a: ["JavaScript running in the browser", "The HTML tags alone", "The CSS file"], c: 0 }
    ],
    "1r-dFbPQ7Z8": [
      { q: "In Flask, what is a route?", a: ["A URL pattern mapped to a Python function", "A folder of templates", "A database table"], c: 0 },
      { q: "What does Jinja do?", a: ["Renders templates into HTML", "Compiles Python to C", "Runs SQL queries"], c: 0 }
    ],
    "WGEy-Bu5Hos": [
      { q: "What does CS50x ask for at the end?", a: ["A final project of your own", "A written exam only", "A group presentation"], c: 0 },
      { q: "What is the usual next step after the course?", a: ["Keep building your own projects", "Stop programming until you take another course", "Only read more theory"], c: 0 }
    ]
  },
  "102": {
    "OvKCESUCWII": [
      { q: "Which language does CS50P teach?", a: ["Python", "C", "SQL"], c: 0 },
      { q: "How do you run a file called hello.py?", a: ["python hello.py", "run hello.py", "hello.py --python"], c: 0 }
    ],
    "JP7ITIXGpHk": [
      { q: "What does print() do?", a: ["Writes text to the output", "Reads a file", "Creates a variable"], c: 0 },
      { q: "Which line assigns the number 5 to x?", a: ["x = 5", "5 = x", "x == 5"], c: 0 }
    ],
    "_b6NgY_pMdw": [
      { q: "Which operator checks whether two values are equal?", a: ["==", "=", "!="], c: 0 },
      { q: "What does elif do?", a: ["Checks another condition when the earlier ones were false", "Repeats the block", "Ends the program"], c: 0 }
    ],
    "-7xg8pGcP6w": [
      { q: "Which loop repeats while a condition stays true?", a: ["while", "for", "if"], c: 0 },
      { q: "What does range(3) give you?", a: ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3"], c: 0 }
    ],
    "LW7g1169v7w": [
      { q: "What is try/except for?", a: ["Handling an error without the program crashing", "Speeding up loops", "Importing modules"], c: 0 },
      { q: "Which error does int('abc') raise?", a: ["ValueError", "TypeError", "NameError"], c: 0 }
    ],
    "MztLZWibctI": [
      { q: "How do you import just one function from a module?", a: ["from module import function", "import function from module", "module(function)"], c: 0 },
      { q: "What is a pip package?", a: ["Third-party code you install to use in Python", "A built-in Python keyword", "A kind of comment"], c: 0 }
    ],
    "tIrcxwLqzjQ": [
      { q: "What does assert do in a test?", a: ["Checks a condition and fails the test if it is false", "Prints a message and continues", "Skips the rest of the file"], c: 0 },
      { q: "Which test runner does CS50P use?", a: ["pytest", "make", "npm"], c: 0 }
    ],
    "KD-Yoel6EVQ": [
      { q: "Which mode opens a file for reading?", a: ["\"r\"", "\"w\"", "\"a\""], c: 0 },
      { q: "What does with open(...) as f: give you?", a: ["A file handle that closes itself afterwards", "A copy of the file in memory", "A locked file"], c: 0 }
    ],
    "hy3sd9MOAcc": [
      { q: "What does \\d match in a regular expression?", a: ["A digit", "A space", "A word"], c: 0 },
      { q: "What does re.search return when nothing matches?", a: ["None", "An empty string", "False"], c: 0 }
    ],
    "e4fwY9ZsxPw": [
      { q: "What is a class?", a: ["A blueprint for objects with their own data and methods", "A list of functions", "A saved variable"], c: 0 },
      { q: "What is __init__?", a: ["The method that runs when an object is created", "The last method of a class", "A built-in test runner"], c: 0 }
    ],
    "6pgodt1mezg": [
      { q: "What is a set in Python?", a: ["An unordered collection of unique values", "A list that keeps order", "A dictionary with no values"], c: 0 },
      { q: "What does a generator do?", a: ["Yields values one at a time instead of building a whole list", "Stores every value in memory first", "Sorts values as they arrive"], c: 0 }
    ]
  },
  "103": {
    "Nn7EX3zkGUo": [
      { q: "Which stack does CS50W build with?", a: ["Python and Django, plus JavaScript", "Ruby on Rails only", "PHP only"], c: 0 },
      { q: "What does Git track?", a: ["Versions and changes of your files", "Only the files you delete", "The server's memory"], c: 0 }
    ],
    "zFZrkCIc2Oc": [
      { q: "Which tag makes a link in HTML?", a: ["<a>", "<link>", "<href>"], c: 0 },
      { q: "How does a CSS class selector start?", a: ["With a dot, like .card", "With a hash, like #card", "With an @ sign"], c: 0 }
    ],
    "NcoBAfJ6l2Q": [
      { q: "What does git commit do?", a: ["Records a snapshot of the changes you staged", "Uploads your code to GitHub", "Deletes old files"], c: 0 },
      { q: "What does git push do?", a: ["Sends your local commits to a remote repository", "Downloads a repository", "Creates a new branch only"], c: 0 }
    ],
    "EOLPQdVj5Ac": [
      { q: "What is a Python dictionary?", a: ["A collection of key-value pairs", "An ordered list of numbers", "A text file"], c: 0 },
      { q: "What does a decorator do?", a: ["Wraps a function to change how it behaves", "Deletes a function", "Renames a variable"], c: 0 }
    ],
    "w8q0C-C1js4": [
      { q: "What does a Django model describe?", a: ["A database table and its fields", "A page template", "A CSS class"], c: 0 },
      { q: "What does urls.py do?", a: ["Maps URLs to views", "Stores the database password", "Runs the tests"], c: 0 }
    ],
    "YzP164YANAU": [
      { q: "What do migrations do?", a: ["Apply your model changes to the database schema", "Copy data between servers", "Rewrite your Python code"], c: 0 },
      { q: "What is a foreign key?", a: ["A field that points to a row in another table", "A key you type to log in", "The first column of every table"], c: 0 }
    ],
    "x5trGVMKTdY": [
      { q: "What does document.querySelector return?", a: ["The first element that matches the selector", "Every matching element", "The page's text"], c: 0 },
      { q: "How do you make a request to a server in modern JavaScript?", a: ["fetch() with await", "document.write()", "window.open()"], c: 0 }
    ],
    "jrBhi8wbzPw": [
      { q: "What is a single-page application?", a: ["A page that updates itself without full reloads", "A website with only one article", "A page that cannot use JavaScript"], c: 0 },
      { q: "What is state in React used for?", a: ["Data that changes and makes the interface re-render", "The page's CSS file", "The server's database"], c: 0 }
    ],
    "WbRDkJ4lPdY": [
      { q: "What does a CI pipeline do?", a: ["Runs tests and builds automatically when code changes", "Writes the code for you", "Hosts the database"], c: 0 },
      { q: "What is Selenium used for?", a: ["Driving a real browser in end-to-end tests", "Compiling Python", "Managing database migrations"], c: 0 }
    ],
    "6PWTxRGh_dk": [
      { q: "What does a load balancer do?", a: ["Spreads incoming requests across several servers", "Stores backups", "Compresses images"], c: 0 },
      { q: "Which practice helps against SQL injection?", a: ["Parameterized queries", "Longer table names", "Storing passwords in plain text"], c: 0 }
    ]
  },
  "104": {
    "wdzA1Z8tKek": [
      { q: "Which language does CS50 SQL teach?", a: ["SQL", "Python", "R"], c: 0 },
      { q: "What makes a database relational?", a: ["Tables connected to each other by keys", "It is stored in one file", "It only holds numbers"], c: 0 }
    ],
    "vHYeChEf2lA": [
      { q: "Which clause filters the rows a query returns?", a: ["WHERE", "ORDER BY", "LIMIT"], c: 0 },
      { q: "What does ORDER BY do?", a: ["Sorts the result", "Removes duplicates", "Groups the rows"], c: 0 }
    ],
    "_2t18Hy9Z0Y": [
      { q: "What is a primary key?", a: ["A column that uniquely identifies each row", "The first column of the table", "A password for the database"], c: 0 },
      { q: "What does a one-to-many relationship mean?", a: ["One row relates to many rows in another table", "One table has one column", "Many tables share one row"], c: 0 }
    ],
    "QzRW6bfv3Fo": [
      { q: "What is normalization for?", a: ["Cutting duplication so data stays consistent", "Making queries slower on purpose", "Encrypting the database"], c: 0 },
      { q: "What is an entity-relationship diagram?", a: ["A picture of the entities and how they relate", "A chart of query times", "A list of users"], c: 0 }
    ],
    "BD08USRd2M8": [
      { q: "Which statement adds new rows?", a: ["INSERT", "SELECT", "DELETE"], c: 0 },
      { q: "What does UPDATE need so it does not change every row?", a: ["A WHERE clause", "A LIMIT of 1000", "An ORDER BY"], c: 0 }
    ],
    "jZwGVuA8PMI": [
      { q: "What is a view?", a: ["A saved query you can use like a table", "A copy of the whole database", "A table you cannot read"], c: 0 },
      { q: "What is an index for?", a: ["Making lookups faster", "Storing backups", "Hiding columns"], c: 0 }
    ],
    "qa5-mKVSQHQ": [
      { q: "What does EXPLAIN show you?", a: ["How the database plans to run the query", "The query's result rows", "The table's password"], c: 0 },
      { q: "What usually happens when a large table is filtered on an unindexed column?", a: ["A full table scan", "An automatic index is created", "The query is refused"], c: 0 }
    ],
    "jXbXGkgT2Xg": [
      { q: "What is a partition for?", a: ["Splitting a big table into smaller pieces", "Duplicating the database", "Deleting old rows"], c: 0 },
      { q: "What does a transaction guarantee?", a: ["All its changes happen, or none do", "It runs faster than other queries", "It skips the indexes"], c: 0 }
    ]
  },
  "106": {
    "DR7hGCOdaRM": [
      { q: "What is R mainly used for?", a: ["Data analysis and statistics", "Building phone apps", "Running web servers"], c: 0 },
      { q: "What is a vector in R?", a: ["An ordered collection of values of one type", "A single number only", "A kind of plot"], c: 0 }
    ],
    "QkqotQEwvxc": [
      { q: "Which type holds text in R?", a: ["character", "integer", "logical"], c: 0 },
      { q: "What does a data frame hold?", a: ["Columns of variables with rows of observations", "Only one column", "A single plot"], c: 0 }
    ],
    "zBS0Vnq6JcA": [
      { q: "Which package gives you filter() and mutate()?", a: ["dplyr", "ggplot2", "testthat"], c: 0 },
      { q: "What does mutate() do?", a: ["Adds or changes columns", "Removes rows", "Sorts the table"], c: 0 }
    ],
    "i0h8vp3A9j8": [
      { q: "What does lapply return?", a: ["A list of results", "A single number", "A plot"], c: 0 },
      { q: "What are purrr's map functions for?", a: ["Applying a function over each element", "Reading Excel files", "Installing packages"], c: 0 }
    ],
    "wIPyom1ozW0": [
      { q: "What is tidy data?", a: ["One row per observation, one column per variable", "Data sorted alphabetically", "Data with no missing values"], c: 0 },
      { q: "What does pivot_longer do?", a: ["Reshapes wide data into a longer form", "Deletes empty columns", "Merges two tables"], c: 0 }
    ],
    "ej187bgCIPw": [
      { q: "Which package is R's main plotting library?", a: ["ggplot2", "dplyr", "readr"], c: 0 },
      { q: "What does aes() define?", a: ["Which data columns map to which visual properties", "The plot's file name", "The colour palette only"], c: 0 }
    ],
    "T4SktHZ17IU": [
      { q: "Which package is used for unit tests in R?", a: ["testthat", "ggplot2", "tidyr"], c: 0 },
      { q: "What does expect_equal check?", a: ["That two values are equal", "That a file exists", "That a plot renders"], c: 0 }
    ],
    "0q6jwG4ZPYc": [
      { q: "Which file describes an R package?", a: ["DESCRIPTION", "README.txt", "package.json"], c: 0 },
      { q: "What is NAMESPACE for?", a: ["Declaring which functions the package exports and imports", "Storing the package's data", "Listing the tests"], c: 0 }
    ]
  },
  "115": {
    "kmJlnUfMd7I": [
      { q: "What does the CIA triad stand for?", a: ["Confidentiality, integrity, availability", "Control, identity, access", "Coding, internet, antivirus"], c: 0 },
      { q: "What is the course's stance on breaking into systems?", a: ["Only for defence and with permission", "Any target is fair game", "It is the main goal of the course"], c: 0 }
    ],
    "kUovJpWqEMk": [
      { q: "What makes a password stronger?", a: ["Length and being unique to one site", "Replacing letters with symbols only", "Changing it slightly between sites"], c: 0 },
      { q: "What is two-factor authentication?", a: ["A second proof beyond the password", "Two passwords typed together", "A password manager"], c: 0 }
    ],
    "X3DVaMnl5n8": [
      { q: "What does encryption protect?", a: ["The confidentiality of data", "The speed of the disk", "The size of the file"], c: 0 },
      { q: "What is a hash used for?", a: ["Checking integrity, and storing passwords one way", "Compressing images", "Sending email"], c: 0 }
    ],
    "9phdZjF8qOk": [
      { q: "What is a firewall?", a: ["A filter on network traffic", "A backup disk", "A password vault"], c: 0 },
      { q: "Why patch software?", a: ["To close vulnerabilities that are already known", "To make it look newer", "To free up disk space"], c: 0 }
    ],
    "5rsKrTh3fAo": [
      { q: "What is SQL injection?", a: ["Sending SQL through untrusted input so the database runs it", "Deleting a database by hand", "Guessing a password"], c: 0 },
      { q: "What is input validation for?", a: ["Rejecting data that does not fit what the code expects", "Making forms longer", "Encrypting the database"], c: 0 }
    ],
    "6IeqJtudKnk": [
      { q: "What does data minimization mean?", a: ["Collecting only the data you actually need", "Storing data in one place", "Deleting all data"], c: 0 },
      { q: "What is anonymization?", a: ["Removing the details that identify people", "Encrypting a database", "Copying data to a backup"], c: 0 }
    ]
  },
  "10": {
    "SAUeGtyLsrk": [
      { q: "What is supervised learning?", a: ["Learning a mapping from examples that have labels", "Learning with no data", "Learning only from rewards"], c: 0 },
      { q: "What is a label?", a: ["The target value the model should predict", "The name of the dataset", "The number of features"], c: 0 }
    ],
    "QoK1nNAURw4": [
      { q: "What does the learning rate control?", a: ["How big each step of the weight update is", "How many features are used", "How the data is split"], c: 0 },
      { q: "What can happen if the learning rate is too large?", a: ["The model overshoots and can diverge", "Training stops immediately", "The data is deleted"], c: 0 }
    ],
    "72AHKztZN44": [
      { q: "What does logistic regression output?", a: ["A probability between 0 and 1", "Any real number", "A category name only"], c: 0 },
      { q: "Which function turns a score into a probability?", a: ["The sigmoid", "The square root", "The average"], c: 0 }
    ],
    "QM0sYbEQSkM": [
      { q: "What is a decision threshold for?", a: ["Deciding the predicted class from a probability", "Setting the learning rate", "Choosing the features"], c: 0 },
      { q: "What can plain accuracy hide on imbalanced data?", a: ["Bad performance on the smaller class", "The size of the dataset", "The training time"], c: 0 }
    ],
    "TyT8i8YIcwI": [
      { q: "What is overfitting?", a: ["Fitting the noise in the training data and doing worse on new data", "Training for too few steps", "Using too little data to start"], c: 0 },
      { q: "What is a validation set for?", a: ["Checking the model on data it was not trained on", "Storing the final model", "Speeding up training"], c: 0 }
    ],
    "0kZIGB_dG80": [
      { q: "What does a hidden layer do?", a: ["Learns intermediate features from the inputs", "Stores the training data", "Chooses the learning rate"], c: 0 },
      { q: "Why does a network need an activation function?", a: ["To add non-linearity between layers", "To slow down training", "To normalise the data"], c: 0 }
    ],
    "ovCyBmlrZGg": [
      { q: "What does backpropagation compute?", a: ["The gradient of the loss for each weight", "The final accuracy", "The size of each layer"], c: 0 },
      { q: "Which way do the weights move?", a: ["Opposite the gradient, downhill on the loss", "Always upward", "Randomly"], c: 0 }
    ],
    "my5wFNQpFO0": [
      { q: "What is an embedding?", a: ["A dense vector that represents an item", "A saved model file", "A kind of label"], c: 0 },
      { q: "Why are embeddings useful for categories?", a: ["Similar items end up close together in the vector space", "They make the file smaller", "They remove the need for training"], c: 0 }
    ],
    "NIwexiIjASA": [
      { q: "Why can a model produce biased outcomes?", a: ["It learns the patterns that are in its training data", "It is trained for too long", "It uses too many features"], c: 0 },
      { q: "What is a fairness check for?", a: ["Comparing outcomes across groups of people", "Measuring training speed", "Compressing the model"], c: 0 }
    ],
    "TvvkoXBA1aw": [
      { q: "What does ReLU output for a negative input?", a: ["Zero", "The input unchanged", "One"], c: 0 },
      { q: "Why is ReLU popular?", a: ["It is cheap to compute and trains well", "It needs no training", "It always outputs positive gradients"], c: 0 }
    ]
  },
  "12": {
    "8SF_h3xF3cE": [
      { q: "What does fast.ai have you do first?", a: ["Train a working model quickly, then understand it", "Study the maths for months first", "Write a framework from scratch"], c: 0 },
      { q: "Which library does the course build on?", a: ["fastai on top of PyTorch", "TensorFlow Lite only", "scikit-learn only"], c: 0 }
    ],
    "F4tvM4Vb3A0": [
      { q: "What is fine-tuning?", a: ["Continuing training of a pretrained model on your own data", "Training a model from random weights", "Deleting the last layer"], c: 0 },
      { q: "What does a validation set protect you from?", a: ["Fooling yourself with overfitting", "Slow downloads", "Running out of disk space"], c: 0 }
    ],
    "hBBOjCiFcuo": [
      { q: "What is data augmentation?", a: ["Making variations of your training images", "Adding more labels by hand", "Copying the dataset twice"], c: 0 },
      { q: "Why start from a pretrained model?", a: ["It has already learned useful features", "It trains without any data", "It needs no GPU"], c: 0 }
    ],
    "toUgBQv1BT8": [
      { q: "What does a confusion matrix show?", a: ["Correct and incorrect predictions for each class", "The training loss curve only", "The size of each image"], c: 0 },
      { q: "What is segmentation?", a: ["Labelling every pixel of an image", "Splitting the dataset", "Cutting a video into frames"], c: 0 }
    ],
    "_rXzeWq4C6w": [
      { q: "What is a tabular model?", a: ["A model on rows and columns, like a spreadsheet", "A model for images only", "A model with no training data"], c: 0 },
      { q: "What is collaborative filtering?", a: ["Recommending from how similar users behaved", "Filtering spam email", "Sorting a table"], c: 0 }
    ],
    "AdhG64NF76E": [
      { q: "What is a random forest?", a: ["A group of decision trees voting together", "A single very deep tree", "A neural network with one layer"], c: 0 },
      { q: "What does feature importance tell you?", a: ["Which columns mattered most to the model", "How long training took", "How many rows you have"], c: 0 }
    ],
    "p4ZZq0736Po": [
      { q: "What is a U-Net used for?", a: ["Image segmentation", "Text translation", "Sorting tables"], c: 0 },
      { q: "What does a GAN's discriminator do?", a: ["Judges whether data is real or generated", "Generates the images", "Labels the dataset"], c: 0 }
    ],
    "htiNBPxcXgo": [
      { q: "What is a language model trained to do?", a: ["Predict the next token of text", "Classify images", "Rank search results only"], c: 0 },
      { q: "What does tokenization do?", a: ["Splits text into the units the model works with", "Translates the text", "Removes all punctuation"], c: 0 }
    ]
  }
};
