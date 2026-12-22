"use strict";
/* =====================================================================
   CHESS: white always moves, from the bottom of the board.
   Each puzzle is [difficulty, position (FEN), solution moves].
   Every position was generated and checked with Stockfish for one clear answer.
   ===================================================================== */
const PUZZLES={
check:[
[1.1,"2R1K3/8/6k1/8/8/8/8/8","c8c6"],
[1.1,"6k1/8/5ppp/8/R7/PP6/2P5/1K6","a4a8"],
[1.1,"7k/7p/8/8/8/3R4/6PP/7K","d3d8"],
[1.1,"8/4RK2/8/8/8/8/8/7k","e7e1"],
[1.1,"8/8/3k4/8/8/8/8/4K1R1","g1g6"],
[1.1,"8/8/8/8/2R3K1/8/7k/8","c4c2"],
[1.2,"6k1/5p2/6p1/8/8/8/PPP5/1K2Q3","e1e8"],
[1.2,"6k1/6p1/8/8/8/6P1/5P1P/5QK1","f1c4"],
[1.3,"1k6/1p6/p1p4B/8/8/8/P1P5/1K6","h6f4"],
[1.3,"7B/2k5/8/1K6/8/8/8/8","h8e5"],
[1.3,"7B/8/8/k7/8/8/8/1K6","h8c3"],
[1.3,"8/5K2/2k5/8/8/8/8/1B6","b1e4"],
[1.3,"8/7B/2k5/8/8/3K4/8/8","h7e4"],
[1.3,"8/8/6k1/8/8/8/6BK/8","g2e4"],
[1.6,"1k6/1p6/1Np5/8/8/8/5PP1/6K1","b6d7"],
[1.6,"6k1/3N1p2/6p1/8/8/8/6P1/7K","d7f6"],
[1.6,"6k1/5p1p/8/7N/8/3P4/1P6/2K5","h5f6"],
[1.6,"7k/6pp/7N/8/8/5P2/6P1/6K1","h6f7"],
[1.6,"8/4K3/1k6/8/1N6/8/8/8","b4d5"],
[1.6,"8/8/7k/8/2K5/8/7N/8","h2g4"]],
free:[
[1.2,"8/8/1k2n3/8/4R3/8/4K3/8","e4e6"],
[1.4,"1k6/1p6/8/8/1nn5/2R5/PbP5/1K6","c3c4"],
[1.4,"1k6/ppp3N1/8/4r3/8/4R1P1/5P2/6K1","e3e5"],
[1.4,"6k1/2b3pp/5p2/2R5/8/8/5PPP/6K1","c5c7"],
[1.4,"6k1/2n4p/5p2/8/2RR4/8/1P1P4/2K5","c4c7"],
[1.4,"6k1/5p1p/4Rr2/8/3r4/7P/8/6K1","e6f6"],
[1.4,"6k1/6pp/5p2/b7/R7/8/5PP1/6K1","a4a5"],
[1.4,"8/3NK3/8/2B5/8/q7/8/7k","c5a3"],
[1.4,"8/5k2/3q4/8/8/1K4Q1/8/8","g3d6"],
[1.4,"8/8/8/8/7r/7Q/k7/3K4","h3h4"],
[1.5,"1k6/ppp5/4R3/4r3/1Br5/8/5PPP/6K1","e6e5"],
[1.5,"6k1/1n4p1/4b2p/8/n4R2/8/5PPP/4N1K1","f4a4"],
[1.5,"6k1/7p/8/8/1r2b2N/8/PPPr1R2/1K6","f2d2"],
[1.6,"1k6/1pp5/8/8/4r3/2P1Q3/1P1P4/2K5","e3e4"],
[1.6,"1k6/pp6/8/8/8/1B3PPP/n2b4/6K1","b3a2"],
[1.6,"6k1/2B2pp1/3B3p/8/8/q7/6PP/7K","d6a3"],
[1.6,"6k1/2N2p2/3B2pp/8/7n/r7/5P2/6K1","d6a3"],
[1.6,"6k1/5pp1/7p/3q4/8/3Q3N/6PP/6K1","d3d5"],
[1.6,"6k1/6pp/8/2p4b/6B1/8/6P1/7K","g4h5"],
[1.6,"7k/6pp/3n4/2n5/8/4B1PP/8/7K","e3c5"],
[1.7,"1B4k1/5ppp/8/8/8/r7/1PPP4/2K5","b2a3"],
[1.7,"1k6/ppp5/8/1B3N2/2b5/8/5PPP/6K1","b5c4"],
[1.7,"4B2k/b5p1/2qN3p/8/8/7P/5PP1/6K1","e8c6"],
[1.7,"6k1/4br1p/5p2/8/8/1P3r2/2PRN3/2K4B","h1f3"],
[1.7,"6k1/5p1p/4r1p1/8/n4b2/8/1PPQ4/2K5","d2f4"],
[1.7,"6k1/B3b1pn/1q6/8/4NB2/8/1P1P4/2K5","a7b6"],
[1.7,"6k1/B4p1p/R7/8/8/5r2/6PP/7K","g2f3"],
[1.8,"7k/8/4q3/8/3b1N2/8/6PP/7K","f4e6"],
[1.9,"1k6/1pp5/5bN1/8/2N5/7r/n4PPP/6KN","g2h3"],
[1.9,"6k1/1b3p1p/8/2N5/8/8/5PPP/6K1","c5b7"],
[1.9,"6k1/5p1p/6p1/3N4/1b6/8/6P1/7K","d5b4"],
[1.9,"6k1/5p2/7p/3r4/5q1R/8/P1P5/1K6","h4f4"],
[1.9,"6k1/6pp/1p6/8/6N1/8/1PPP3b/2K5","g4h2"],
[1.9,"7k/1R4pp/8/1q6/8/8/5PPP/6K1","b7b5"],
[1.9,"7k/7p/5r1R/8/8/8/6PP/6K1","h6f6"],
[1.9,"8/3q4/3R4/3p4/5K2/k4B2/5n2/8","d6d7"],
[2.0,"1k6/1p6/2p1Bq2/8/4b1N1/8/5PPP/6K1","g4f6"],
[2.0,"6k1/5p1p/1q6/2N5/8/8/1RQ2PPP/6K1","b2b6"],
[2.1,"1k2B3/1p5q/p1p4Q/8/8/8/5P2/6K1","h6h7"],
[2.1,"1k6/p6R/1rp5/R4b2/4p3/2P5/PP6/1K6","a5f5"],
[2.1,"3k4/8/3b1q2/8/3n3B/1N6/2B5/1K6","h4f6"],
[2.1,"6k1/2b2ppp/8/5r1R/p1N5/1n6/5PP1/6K1","h5f5"],
[2.1,"6k1/r4ppp/3n4/p7/3R4/2PB4/1P1P4/2K5","d4d6"],
[2.1,"7k/1q5p/8/8/4Q3/8/1PPP4/2K5","e4b7"],
[2.1,"7k/6p1/1q3R1p/8/4n3/P7/BPP3b1/1K6","f6b6"],
[2.1,"7k/6p1/7p/4B3/3q4/8/1PP5/2K5","e5d4"],
[2.1,"N3B1k1/5ppp/8/8/r7/8/7P/6K1","e8a4"],
[2.2,"1k6/1pp5/3p4/8/8/1Q4r1/1PPPr3/2K5","b3g3"],
[2.2,"6Bk/5npp/8/8/B7/6r1/1P1P4/2K5","g8f7"],
[2.2,"6k1/2N3p1/7p/8/8/1rB5/PP6/1K6","a2b3"],
[2.2,"6k1/2b2p1p/8/3B4/8/8/r5PP/6BK","d5a2"],
[2.2,"6k1/5pp1/8/8/8/q1BP4/1P6/2K5","b2a3"],
[2.2,"7k/2p4p/2n5/8/4B3/2P2B2/PP3b2/1K6","e4c6"],
[2.3,"6k1/2N3pp/8/6r1/8/1r2n3/1n3PQP/6K1","g2g5"],
[2.3,"6k1/5ppp/1B6/q3B3/4n3/4N3/P1P1p3/1K6","b6a5"],
[2.3,"6k1/5ppp/8/8/r7/1P6/2PP3R/2K3N1","b3a4"],
[2.4,"1k6/pppB2B1/1r6/8/1N5p/2b4p/6PP/7K","g7c3"],
[2.4,"6k1/7p/6pr/3N4/8/p5nP/R4PP1/6K1","f2g3"],
[2.4,"7k/6pp/5p2/r7/5Nb1/5P1R/6PP/6K1","f3g4"],
[2.5,"1k6/ppp3n1/8/8/1R6/1q2B3/7P/6K1","b4b3"],
[2.5,"6k1/5ppp/8/8/3B4/1N5P/3r1PP1/6K1","b3d2"],
[2.5,"6k1/6p1/4n2b/8/6R1/6P1/q6R/6K1","h2a2"],
[2.6,"6k1/1b3pp1/6R1/1p4nb/8/8/1P1P4/2K2B2","g6g5"],
[2.6,"6k1/R1r3pp/5p2/8/6R1/2n5/2PP4/2K5","a7c7"],
[2.6,"7k/7p/1rR3pn/6N1/8/8/NPPP4/2K5","c6b6"],
[2.7,"1k6/ppp5/8/Q7/1r6/5P1r/8/6K1","a5b4"],
[2.9,"6k1/Q4ppp/8/2qp2r1/8/7R/PPP5/1K6","a7c5"],
[2.9,"7k/4r1p1/7p/8/7R/r2P2R1/1PP5/2K5","b2a3"],
[3.3,"1k6/ppr5/1Q4q1/2B5/8/8/1PPP4/2K5","b6g6"],
[3.3,"6k1/5pp1/4b1Q1/6q1/6B1/8/6PP/7K","g6g5"],
[3.4,"6k1/1r1N3p/5p2/8/8/3B1q2/1R4PP/7K","g2f3"],
[3.9,"1k6/2p5/pp6/1r6/Q1b1p3/1N3PP1/7P/B5K1","a4c4"]],
mate1:[
[2.0,"1k6/ppp5/6p1/8/8/8/4Q3/7K","e2e8"],
[2.0,"7k/8/7K/8/5R2/8/8/N7","f4f8"],
[2.1,"4N2k/6pp/8/8/8/6Q1/5P1P/6K1","g3g7"],
[2.1,"7k/6pp/8/8/1R6/8/1PP5/1K6","b4b8"],
[2.1,"7k/6pp/8/8/2R5/1P6/3P4/2K5","c4c8"],
[2.1,"7k/6pp/8/8/8/8/8/Q1K5","a1a8"],
[2.2,"1k6/ppp3R1/8/8/8/8/6PP/7K","g7g8"],
[2.2,"1k6/ppp5/8/8/8/3R4/1P6/2KN4","d3d8"],
[2.2,"6k1/5pp1/4bB2/b7/8/5P2/6QP/6K1","g2g7"],
[2.2,"6k1/5ppp/4R3/8/8/8/P1P5/1K6","e6e8"],
[2.2,"6k1/5ppp/8/8/8/6P1/np1Q4/7K","d2d8"],
[2.2,"6k1/5ppp/8/8/8/8/2Q5/2R4K","c2c8"],
[2.2,"7k/6pp/4B3/8/8/8/6PP/R6K","a1a8"],
[2.2,"7k/6pp/4p3/R7/8/7P/6P1/7K","a5a8"],
[2.2,"7k/6pp/6R1/8/8/5P2/6PP/4Q1K1","e1e8"],
[2.2,"7k/6pp/8/8/8/3N3Q/6P1/7K","h3c8"],
[2.2,"7k/6pp/8/8/8/3Q4/5P1P/6K1","d3d8"],
[2.2,"N6k/3R2pp/8/8/8/6P1/7P/6K1","d7d8"],
[2.3,"1k6/ppp5/6R1/8/8/1P3N2/P1P5/1K6","g6g8"],
[2.3,"6k1/4Rppp/8/8/8/2N5/P1P5/1K6","e7e8"],
[2.3,"6k1/5ppp/8/1N6/8/8/3P3Q/2K5","h2b8"],
[2.3,"6k1/5ppp/8/5R2/4R3/8/PP6/1K6","e4e8"],
[2.3,"7k/4B1pp/R7/8/8/8/1PPPR3/2K5","a6a8"],
[2.3,"7k/6pp/8/8/6Q1/6P1/6NP/6K1","g4c8"],
[2.4,"1k6/ppp5/3N4/8/2R5/4R3/1PPP4/2K5","e3e8"],
[2.4,"6k1/5ppp/8/8/5Q2/1P6/P1P5/1KN5","f4b8"],
[2.4,"6k1/5ppp/8/8/8/N4Q2/5PPP/6K1","f3a8"],
[2.4,"7k/6pp/2N4B/8/8/8/1P3R2/1K6","f2f8"],
[2.4,"7k/6pp/8/6N1/8/6PP/8/2R4K","c1c8"],
[2.5,"1k6/ppp5/4p3/2q5/8/1p5R/3Q1PP1/6K1","d2d8"],
[2.6,"1k6/ppp4N/2Q5/8/8/3pp3/6PP/7K","c6e8"],
[2.6,"2N4k/6pp/6p1/8/3Q4/7p/BPPP1b2/2K5","d4d8"],
[2.6,"6k1/5ppp/8/3N4/8/1QB5/1PP5/2K5","b3b8"],
[2.6,"7k/6pp/8/1R4r1/pB6/1P6/P1P4R/1K6","b5b8"],
[2.7,"1k6/pp5N/q1R5/8/8/1P6/2P3Q1/2K5","g2g8"],
[2.7,"6k1/5ppp/8/5N2/4R3/8/5PPP/6K1","e4e8"],
[2.7,"8/8/8/8/8/1n6/5KBk/6N1","g1f3"],
[2.8,"1k6/p2R4/5R2/1b6/8/8/5PPP/6K1","f6f8"],
[2.8,"1k6/ppp5/8/4N3/1Q6/7P/5PP1/6KR","b4f8"],
[2.8,"1k6/ppp5/8/4NRn1/8/4R2n/6PP/7K","f5f8"],
[2.8,"3K4/8/7k/8/7N/8/2Q5/5B2","c2g6"],
[2.8,"6k1/3p1ppp/8/3ppN2/8/RP6/3P4/2K5","a3a8"],
[2.8,"6k1/5Npp/5p2/1R4pb/7n/4Q3/1PPP4/2K5","e3e8"],
[2.8,"6k1/5ppp/8/8/5qN1/1P4n1/P1PR3N/1K6","d2d8"],
[2.8,"7k/N6p/8/6N1/8/8/2Q2PP1/6K1","c2h7"],
[2.8,"7k/Q5pp/b7/8/6N1/2P2R2/1P6/2K5","f3f8"],
[2.9,"4k3/1R6/6R1/8/2B5/2K5/8/8","g6g8"],
[2.9,"6k1/6pp/6NR/8/4B3/8/1P6/1K6","e4d5"],
[2.9,"7k/6p1/5N2/8/5N2/8/5PPP/6K1","f4g6"],
[2.9,"7k/6pp/5N1B/5N2/8/6Pp/5PbP/6K1","h6g7"],
[2.9,"7k/7p/6R1/8/7B/P7/1PP5/1K6","h4f6"],
[2.9,"7k/7p/8/8/1R4Q1/1N3P2/6P1/6K1","b4b8"],
[2.9,"7k/B6p/8/8/8/1N4R1/PPP5/1K6","a7d4"],
[3.0,"6k1/5p1p/4Q1p1/8/1Rr5/8/5PPP/B5K1","e6e8"],
[3.0,"8/8/8/1Q6/8/2K5/k7/8","b5b2"],
[3.1,"1k6/p5R1/1pp4Q/8/8/8/1PPP4/2K5","h6h8"],
[3.1,"2B1k3/Q7/8/8/2K5/6pR/8/8","h3h8"],
[3.1,"4k3/2Q5/6N1/8/8/6K1/8/8","c7e7"],
[3.2,"1K6/8/6R1/7k/8/5N2/4N3/8","e2f4"],
[3.2,"5B1k/3bN1pp/4N3/8/8/4p2P/p4PP1/6K1","f8g7"],
[3.2,"5RNk/8/3K4/8/8/6R1/8/8","g8f6"],
[3.2,"5k2/8/6Q1/3B4/8/R4b1K/1n6/8","g6f7"],
[3.2,"6k1/1Q4pp/8/8/8/1R6/R4P2/6K1","a2a8"],
[3.2,"7k/4N1pp/3N4/8/8/5PB1/n5PP/6K1","d6f7"],
[3.2,"7k/B5p1/5Npp/3p4/p4N2/3P4/1PP5/2K5","f4g6"],
[3.3,"1k6/4Q1p1/8/5R2/8/q7/8/7K","f5f8"],
[3.3,"1k6/p1p1N3/8/7R/8/P1P5/1P1p2Qr/1K6","h5b5"],
[3.3,"5K1R/2b4N/6R1/8/8/7k/8/8","h7f6"],
[3.3,"6k1/2Q3pp/8/8/1R6/2PP4/4B3/2K5","b4b8"],
[3.3,"6kB/3Q2p1/1q3p1p/8/8/8/5PPP/6K1","d7g7"],
[3.3,"7k/2Q4p/8/8/8/R7/5P2/6K1","a3a8"],
[3.3,"7k/5p2/8/1K6/6Q1/3p1p2/8/2R5","c1h1"],
[3.3,"7k/6p1/2N3Q1/2p5/8/2P5/P7/1K3R2","f1f8"],
[3.3,"B5Q1/K1k5/6p1/1q6/3R4/8/1q6/8","g8d8"],
[3.4,"1k6/5R2/1pp5/6Q1/2N5/pP2r3/P1P1p3/1K6","g5d8"],
[3.4,"6k1/1R4p1/2R2Q2/8/8/2P5/1P1P4/2K5","f6g7"],
[3.4,"6k1/2R5/5p2/5Q2/1N6/5Pr1/6PP/6K1","f5c8"],
[3.4,"6k1/2bQ2pp/1r6/N7/8/6P1/b4PRP/6K1","d7e8"],
[3.4,"6k1/3Q2pp/8/1n4b1/8/8/4NPPP/6KR","d7e8"],
[3.4,"7k/2B4p/6p1/8/2Q4N/3P4/1P6/2K5","c7e5"],
[3.4,"7k/7p/1B6/8/6Q1/8/6PP/1R4K1","b6d4"],
[3.5,"1k1N2Q1/1pp5/p7/8/8/8/4N1PP/6K1","d8c6"],
[3.5,"6k1/1Q5p/6p1/8/8/R7/6PP/4N1K1","a3a8"],
[3.5,"6k1/2Q3pp/5p2/8/5n2/R1P5/PP2b3/1K6","a3a8"],
[3.5,"6k1/3Q2pp/2N5/3r4/8/8/1PPP2n1/2K3R1","d7e8"],
[3.5,"7k/1Q5p/8/4N3/8/3R4/5PPP/6K1","d3d8"],
[3.5,"N5k1/3Q2pp/8/8/B7/5P2/1n4PP/6K1","d7e8"],
[3.6,"1RN3k1/5ppp/8/8/6b1/3p2N1/1P6/1K6","c8e7"],
[3.6,"1k1N1R2/1pp5/p7/8/3p4/8/4b1PP/7K","d8c6"],
[3.7,"1R2N1k1/5ppp/4N1n1/2p5/8/8/1PPP4/2K5","e8f6"],
[3.7,"1RN3k1/5ppp/2n5/3p4/8/3b2P1/5P1P/6K1","c8e7"],
[3.7,"4k3/1B6/5Q2/8/6K1/8/8/8","b7c6"],
[3.7,"8/8/1K6/8/3p4/6Q1/8/1B5k","b1e4"],
[3.7,"R5Bk/6pp/8/8/2q2N2/8/PPP5/1K6","g8c4"],
[3.8,"1k3B1R/pp1b4/2p5/8/8/8/5PP1/6K1","f8d6"],
[3.8,"7k/7p/1B6/3Q4/8/1P2R3/2PP4/2K5","b6d4"],
[3.8,"Q3N1k1/5ppp/1n6/3R4/8/1P1pr3/P1P5/1K6","e8f6"],
[3.9,"1k2NQ2/p1p2p2/8/3b4/1r6/8/1PPP4/2K4N","e8d6"],
[4.0,"6k1/8/7Q/8/6B1/1p6/3q1PPP/6K1","g4e6"],
[4.0,"R2B2k1/5ppp/8/8/1N6/8/1PPP1p1b/2K5","d8c7"]],
fork:[
[3.0,"1r6/k7/8/8/1N6/8/2KR4/8","b4c6 a7b6 c6b8"],
[3.0,"8/8/1K5N/2R5/7k/4r3/8/8","h6f5 h4g4 f5e3"],
[3.1,"K7/8/8/4r2k/8/8/8/6Q1","g1h2 h5g4 h2e5"],
[3.2,"2r4k/6p1/8/4q3/7N/1B6/1PP5/2K5","h4g6 h8h7 g6e5"],
[3.2,"5N1k/6p1/8/8/7r/8/2B3PP/7K","f8g6 h8g8 g6h4"],
[3.2,"5r1k/6p1/R6p/8/7N/6P1/8/7K","h4g6 h8g8 g6f8"],
[3.2,"6k1/5p1p/2N5/5q2/8/5P1P/6P1/6K1","c6e7 g8g7 e7f5"],
[3.2,"8/3rQ3/1k2K3/8/8/2r5/2B5/8","e7b4 b6a6 b4c3"],
[3.3,"1k6/p1p1r3/n7/4N3/8/7R/6PP/7K","e5c6 b8b7 c6e7"],
[3.3,"1k6/p3r3/2p5/8/8/6n1/P7/1K1Q4","d1d8 b8b7 d8e7"],
[3.3,"2r3k1/5ppp/6N1/8/8/8/5PPP/6K1","g6e7 g8f8 e7c8"],
[3.3,"6k1/5p1p/6p1/8/r7/4Q3/6PP/6K1","e3e8 g8g7 e8a4"],
[3.3,"6k1/5p1p/r7/5Q2/8/7P/5PP1/6K1","f5c8 g8g7 c8a6"],
[3.3,"R6K/8/1k6/8/8/1q1B4/8/8","a8b8 b6c5 b8b3"],
[3.4,"1R6/8/K7/1B5k/8/5n2/8/7q","b8h8 h5g4 h8h1"],
[3.4,"4r1k1/1R3p1p/6p1/3N4/8/8/5PPP/3b2K1","d5f6 g8f8 f6e8"],
[3.4,"6k1/1r4pp/3r1p2/8/6Q1/8/5PPP/6K1","g4c8 g8f7 c8b7"],
[3.4,"R7/8/2n4k/3B3r/5K2/8/8/8","a8h8 h6g7 h8h5"],
[3.5,"6kq/5p2/5n2/3R4/8/6B1/1P1P4/2K5","d5d8 g8h7 d8h8"],
[3.6,"1k6/pp2N3/n7/8/1B3r2/8/PPP5/1K6","b4d6 b8a8 d6f4"],
[3.6,"1k6/pp6/8/8/nB6/8/2PP3r/2K4N","b4d6 b8c8 d6h2"],
[3.6,"6k1/6pp/8/8/3N4/b7/r3B1PP/7K","e2c4 g8h8 c4a2"],
[3.6,"6kr/1R4pp/5p2/8/8/4b2P/5PP1/6K1","b7b8 g8f7 b8h8"]],
mate2:[
[3.9,"k7/4Q3/7K/8/8/8/8/1B6","b1e4 a8b8 e7b7"],
[4.0,"K7/8/bp6/8/8/4B3/6Q1/k7","e3d4 a1b1 g2b2"],
[4.1,"1k6/8/1NR5/1R4p1/8/8/5P1P/6K1","b6c8 b8a8 c6a6"],
[4.1,"8/3k4/6Q1/8/8/8/7R/3B2K1","h2h7 d7c8 g6g8"],
[4.1,"8/8/5k2/K7/6R1/4N3/8/4Q3","e3d5 f6f7 e1e7"],
[4.2,"1k2N3/p6Q/8/4r3/2b5/1P6/3P4/2KR4","h7c7 b8a8 c7c8"],
[4.2,"1k6/1pp5/8/3b4/8/8/RP1P3R/2K5","h2h8 d5g8 h8g8"],
[4.2,"1k6/8/pp5Q/8/3r4/6P1/1R5P/2R4K","h6b6 b8a8 b6a6"],
[4.2,"1k6/pp4R1/1n6/8/8/6p1/2RP4/2K5","g7g8 b6c8 c2c8"],
[4.2,"1k6/pppr4/8/2Q2N2/8/6P1/8/6K1","c5f8 d7d8 f8d8"],
[4.2,"6k1/5p2/5Bp1/8/1Q4R1/8/1p4PP/7K","b4b8 g8h7 b8h8"],
[4.2,"6k1/5pp1/8/8/8/4R3/5PPP/3Q2K1","e3e8 g8h7 d1h5"],
[4.2,"7k/2R3pp/4r3/8/8/1N6/5P1P/6K1","c7c8 e6e8 c8e8"],
[4.2,"8/1k6/5R2/8/8/7R/4K3/8","h3h7 b7a8 f6f8"],
[4.3,"1k1N3R/pp6/2p5/8/8/1PP2r2/P7/1K6","d8e6 f3f8 h8f8"],
[4.3,"1k6/pp6/2B5/8/1R6/8/4R2P/7K","b4b7 b8a8 e2e8"],
[4.3,"1k6/ppp3nB/5R2/8/7p/8/P1P5/1K6","f6f8 g7e8 f8e8"],
[4.3,"1k6/ppp5/8/6R1/1b4B1/5P2/6PP/6K1","g5g8 b4f8 g8f8"],
[4.3,"6k1/1R4pp/8/1N6/8/Q7/1b1r2PP/7K","a3a8 d2d8 a8d8"],
[4.3,"6k1/2r2ppp/8/8/4n3/8/R3R2P/N6K","a2a8 c7c8 a8c8"],
[4.3,"6k1/4Bp1p/6p1/8/1N6/2Q4P/5PP1/6K1","c3c8 g8g7 c8f8"],
[4.3,"6k1/8/6p1/8/8/6Q1/N2B2PP/7K","g3g6 g8h8 d2c3"],
[4.3,"6k1/Rn3ppp/8/8/8/7P/3Q2Pn/6K1","a7a8 b7d8 d2d8"],
[4.3,"7k/6pp/2R5/4B1b1/8/6p1/5PPP/6K1","c6c8 g5d8 c8d8"],
[4.3,"7k/6pp/6R1/8/1Q6/1b6/PPP1b3/1K6","b4f8 b3g8 f8g7"],
[4.3,"7k/7p/R6N/8/8/8/3r1P1P/5QK1","f1a1 d2d4 a1d4"],
[4.4,"1N4k1/6pp/3Q4/8/8/1P1P4/2PB4/2K5","d6e6 g8f8 b8d7"],
[4.4,"1k6/pp6/2pn2Q1/8/6R1/8/6PP/6K1","g6d6 b8c8 g4g8"],
[4.4,"6k1/R4pp1/8/8/8/2BP4/1PP2Q2/2K5","f2f7 g8h8 f7g7"],
[4.5,"6k1/6pp/1Q3p2/8/7p/7B/3p1PPP/6K1","h3e6 g8h8 b6d8"]]
};

/* Star hunts: [difficulty, piece, stars, walls, extra]. Made fresh each time. */
const STARS=[[1.0,"R",1,0],[1.1,"B",1,0],[1.2,"Q",1,0],[1.4,"K",1,0],[1.7,"N",1,0],[1.9,"R",2,0],[2.1,"B",2,0],[2.3,"Q",2,0],[2.5,"N",2,0],[2.7,"R",2,5],[3.0,"B",3,4],[3.2,"N",3,0],[3.5,"R",3,8],[3.8,"N",3,6],[4.2,"Q",4,8],[4.5,"N",4,5]];
const PIECE={P:"pawn",N:"knight",B:"bishop",R:"rook",Q:"queen",K:"king"};
const HOW={P:"A pawn steps forward one square. It takes corner to corner.",R:"A rook slides in straight lines, as far as it likes.",B:"A bishop slides corner to corner, as far as it likes.",Q:"A queen slides straight or corner to corner.",K:"A king moves just one square, any way.",N:"A knight jumps in an L: two squares, then one to the side."};

/* ---------- rules ----------  squares are 0..63, 0 = top left */
const sqOf=s=>(8-+s[1])*8+s.charCodeAt(0)-97;
const mvOf=u=>[sqOf(u.slice(0,2)),sqOf(u.slice(2,4))];
function boardOf(fen){const b=[];for(const c of fen.split(" ")[0].replace(/\//g,""))/\d/.test(c)?b.push(...Array(+c).fill("")):b.push(c);return b}
const fenOf=b=>Array.from({length:8},(_,r)=>b.slice(r*8,r*8+8).map(c=>c||"1").join("").replace(/1+/g,m=>m.length)).join("/");
const isW=c=>c!==""&&c===c.toUpperCase();
const DIAG=[[1,1],[1,-1],[-1,1],[-1,-1]],LINE=[[1,0],[-1,0],[0,1],[0,-1]],JUMP=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
/* squares a piece can go to, ignoring checks. attacks=true gives the squares it guards. */
function reach(b,s,attacks){
  const c=b[s],w=isW(c),r=s>>3,f=s&7,out=[],go=(dr,df,far)=>{
    for(let i=1;i<=far;i++){const y=r+dr*i,x=f+df*i;if(y<0||y>7||x<0||x>7)return;const t=y*8+x,o=b[t];
      if(!o)out.push(t);else{if(attacks||isW(o)!==w)out.push(t);return}}};
  switch(c.toUpperCase()){
    case"R":LINE.forEach(d=>go(...d,8));break;case"B":DIAG.forEach(d=>go(...d,8));break;
    case"Q":LINE.concat(DIAG).forEach(d=>go(...d,8));break;case"K":LINE.concat(DIAG).forEach(d=>go(...d,1));break;
    case"N":JUMP.forEach(d=>go(...d,1));break;
    case"P":{const d=w?-1:1,y=r+d;if(y<0||y>7)break;
      for(const x of[f-1,f+1])if(x>=0&&x<8){const t=y*8+x;if(attacks||(b[t]&&isW(b[t])!==w))out.push(t)}
      if(!attacks&&!b[y*8+f]){out.push(y*8+f);if(r===(w?6:1)&&!b[(y+d)*8+f])out.push((y+d)*8+f)}}}
  return out;
}
const guards=(b,t,w)=>b.reduce((a,c,s)=>(c&&isW(c)===w&&reach(b,s,true).includes(t)&&a.push(s),a),[]);
const play=(b,[a,z])=>{const n=[...b];n[z]=n[a];n[a]="";if(n[z]==="P"&&z<8)n[z]="Q";if(n[z]==="p"&&z>55)n[z]="q";return n};
const inCheck=(b,w)=>{const k=b.indexOf(w?"K":"k");return k>=0&&guards(b,k,!w).length>0};
const legalFrom=(b,s)=>{const w=isW(b[s]);return reach(b,s).filter(t=>!inCheck(play(b,[s,t]),w))};
const legal=(b,w)=>b.flatMap((c,s)=>c&&isW(c)===w?legalFrom(b,s).map(t=>[s,t]):[]);
const isMate=(b,w)=>inCheck(b,w)&&!legal(b,w).length;

/* ---------- the pieces: classic chess-set shapes ---------- */
const BASE=["path",{d:"M22 91V86Q22 78 31 77H69Q78 78 78 86V91Z"}];
/* [tag, attributes, "line" for inside details, "dot" for small solid details] */
const SHAPE={
P:[["path",{d:"M41 50H59Q60 67 71 78H29Q40 67 41 50Z"}],["circle",{cx:50,cy:34,r:15}],["rect",{x:35,y:47,width:30,height:8,rx:4}],BASE],
R:[["path",{d:"M35 40H65L70 78H30Z"}],["path",{d:"M25 15H38V24H44V15H56V24H62V15H75V35L67 43H33L25 35Z"}],["path",{d:"M34 43H66"},"line"],BASE],
N:[["path",{d:"M33 78C33 62 49 57 51 45C45 50 38 50 33 54C28 59 23 61 19 56C14 50 18 45 22 39C26 32 27 28 33 23L34 10L45 18C64 19 78 36 78 58C78 66 76 73 75 78Z"}],["path",{d:"M52 26C64 34 68 48 66 68"},"line"],["circle",{cx:37,cy:33,r:3.6},"dot"],["circle",{cx:24,cy:50,r:2.2},"dot"],BASE],
B:[["path",{d:"M42 60H58Q59 70 70 78H30Q41 70 42 60Z"}],["path",{d:"M50 15C68 28 72 44 63 56H37C28 44 32 28 50 15Z"}],["circle",{cx:50,cy:11,r:5.5}],["path",{d:"M50 28V46M41 37H59"},"line"],["rect",{x:33,y:54,width:34,height:8,rx:4}],BASE],
Q:[["path",{d:"M26 62L13 30L31 48L31 18L44 45L50 13L56 45L69 18L69 48L87 30L74 62Z"}],["circle",{cx:13,cy:28,r:5}],["circle",{cx:31,cy:16,r:5}],["circle",{cx:50,cy:11,r:5}],["circle",{cx:69,cy:16,r:5}],["circle",{cx:87,cy:28,r:5}],["path",{d:"M26 61H74L69 78H31Z"}],BASE],
K:[["path",{d:"M46 4H54V11H61V19H54V30H46V19H39V11H46Z"}],["path",{d:"M50 36C58 23 86 26 82 47C80 57 71 60 71 67H29C29 60 20 57 18 47C14 26 42 23 50 36Z"}],["path",{d:"M50 37V66"},"line"],["rect",{x:28,y:65,width:44,height:13,rx:3}],BASE]};
function piece(c,x,y){
  const w=isW(c),fill=w?"#fff":"#2a2a35",edge=w?"#15302e":"#0d0d14",detail=w?"#15302e":"#fff";
  const g=sv("g",{transform:`translate(${x+2} ${y+2}) scale(.96)`,"stroke-linejoin":"round","stroke-linecap":"round"});
  for(const[tag,at,kind]of SHAPE[c.toUpperCase()])g.append(sv(tag,{...at,fill:kind==="line"?"none":kind==="dot"?detail:fill,stroke:kind==="dot"?"none":kind==="line"?detail:edge,"stroke-width":kind==="line"?3:3.5}));
  return g;
}
const XY=s=>[(s&7)*100,(s>>3)*100];
/* o: {sel, dots, stars, glow, warn, arrow, last, tap} */
function drawBoard(b,o={}){
  const g=[];
  for(let s=0;s<64;s++){const[x,y]=XY(s),dark=((s&7)+(s>>3))%2;
    g.push(sv("rect",{x,y,width:100,height:100,fill:o.sel===s?"#ffc53d":(o.last||[]).includes(s)?(dark?"#e0b64a":"#ffe08f"):o.warn===s?"#f3907a":dark?"#7fb3a8":"#eaf4ef"}))}
  const lab=["8","7","6","5","4","3","2","1"];
  for(const s of o.stars||[]){const[x,y]=XY(s);g.push(sv("polygon",{points:"50,14 60,39 87,41 66,58 73,85 50,70 27,85 34,58 13,41 40,39",transform:`translate(${x} ${y})`,fill:"#ffc53d",stroke:"#8a5a00","stroke-width":3}))}
  b.forEach((c,s)=>{if(c){const[x,y]=XY(s);if(o.glow===s)g.push(sv("circle",{cx:x+50,cy:y+50,r:46,fill:"none",stroke:"#c93a22","stroke-width":7,class:"glow"}));g.push(piece(c,x,y))}});
  for(const s of o.dots||[]){const[x,y]=XY(s);g.push(b[s]||(o.stars||[]).includes(s)?sv("circle",{cx:x+50,cy:y+50,r:43,fill:"none",stroke:"#c93a22","stroke-width":8,opacity:.75}):sv("circle",{cx:x+50,cy:y+50,r:15,fill:"#15302e",opacity:.45}))}
  if(o.arrow){const[a,z]=o.arrow.map(s=>XY(s).map(n=>n+50)),d=Math.hypot(z[0]-a[0],z[1]-a[1]),u=[(z[0]-a[0])/d,(z[1]-a[1])/d],e=[z[0]-u[0]*42,z[1]-u[1]*42];
    g.push(sv("line",{x1:a[0],y1:a[1],x2:e[0],y2:e[1],stroke:"#c93a22","stroke-width":14,"stroke-linecap":"round",opacity:.85}),sv("polygon",{points:[[z[0]-u[0]*8,z[1]-u[1]*8],[e[0]-u[1]*26,e[1]+u[0]*26],[e[0]+u[1]*26,e[1]-u[0]*26]].join(" "),fill:"#c93a22",opacity:.85}))}
  if(o.tap)for(let s=0;s<64;s++){const[x,y]=XY(s);const name=(b[s]?(isW(b[s])?"white ":"black ")+PIECE[b[s].toUpperCase()]+", ":(o.stars||[]).includes(s)?"star, ":"")+"abcdefgh"[s&7]+lab[s>>3];
    const r=sv("rect",{x,y,width:100,height:100,fill:"transparent","data-s":s,role:"button","aria-label":name});r.addEventListener("click",()=>o.tap(s));g.push(r)}
  return sv("svg",{viewBox:"0 0 800 800",class:"board",role:o.tap?"group":"img","aria-label":"Chess board"},...g);
}
const boardPicture=(fen,arrow,stars)=>drawBoard(boardOf(fen),{arrow,stars});

/* ---------- item bank ---------- */
BANK.moves=STARS.map(([b,p,n,w])=>({id:"c:star"+p+n+"-"+w,k:"star",b,p,n,w,fresh:true}));
const puz=(kind)=>PUZZLES[kind].map(([b,fen,line])=>({id:"c:"+kind+":"+fen,k:"chess",kind,b,fen,line:line.split(" ").map(mvOf)}));
BANK.capture=puz("free");BANK.mate=[...puz("check"),...puz("mate1")];BANK.tactics=[...puz("fork"),...puz("mate2")];

function chessFrame(q,holder,side){
  frame([el("div",{class:"chess"},holder,el("div",{class:"stack"},el("p",{class:"q"},q),el("div",{},hear("Hear it",q)),...side))],"wide");
}
/* ---------- star hunt ---------- */
function makeStars(it){
  for(let tries=0;tries<400;tries++){
    const sq=shuffle([...Array(64).keys()]),b=Array(64).fill(""),at=sq[0];b[at]=it.p;
    const stars=sq.slice(1,1+it.n);sq.slice(1+it.n,1+it.n+it.w).forEach(s=>b[s]=s>7&&s<56?"P":"");
    const n=solveStars(b,at,stars);
    if(n&&n.length>=it.n&&n.length<=it.n+(it.n>1?1:0))return{b,at,stars,path:n};
  }
  const b=Array(64).fill("");b[56]="R";return{b,at:56,stars:[0],path:[0]};
}
function solveStars(b,at,stars){
  const full=(1<<stars.length)-1,seen=new Set([at+",0"]);let q=[[at,0,[]]];
  while(q.length){const nx=[];for(const[s,m,p]of q){if(p.length>6)return null;const bb=[...b];bb[at]="";bb[s]=b[at];
    for(const t of reach(bb,s)){const i=stars.indexOf(t),m2=i<0?m:m|1<<i,k=t+","+m2;if(seen.has(k))continue;seen.add(k);const p2=[...p,t];if(m2===full)return p2;nx.push([t,m2,p2])}}q=nx}
  return null;
}
function starQ(it,skill){
  const S0=makeStars(it),N=S0.path.length,name=PIECE[it.p],q=N===1?`Tap the ${name}. Then tap the star it can reach.`:`Catch ${it.n===1?"the star":(it.n===2?"both":"all "+it.n)+" stars"} with the ${name} in ${N} moves.`;
  const holder=el("div",{}),box=el("div",{"aria-live":"polite"}),left=el("p",{class:"soft"});
  let path=[],on=false,t=1,done=false,hintGlow=null;
  const check=btn("Check it",()=>{
    const st=state();
    if(!st.stars.length)return end(t);
    if(t===1){t=2;path=[];on=false;hintGlow=S0.path[0];draw();nudge(box,HOW[it.p]+(N>1?" Try starting with the glowing square.":""))}
    else end(0)});
  const undo=btn("Undo",()=>{path.pop();draw()},"btn alt small"),clear=btn("Start over",()=>{path=[];draw()},"btn alt small"),acts=el("div",{class:"row"},check,undo,clear);
  const state=()=>{const b=[...S0.b];b[S0.at]="";const s=path.length?path[path.length-1]:S0.at;b[s]=it.p;return{b,s,stars:S0.stars.filter(x=>!path.includes(x))}};
  const draw=()=>{const st=state(),can=!done&&path.length<N&&st.stars.length;
    holder.replaceChildren(drawBoard(st.b,{stars:st.stars,sel:on&&can?st.s:null,dots:on&&can?reach(st.b,st.s):[],warn:!path.length&&hintGlow!=null&&N>1?hintGlow:null,last:path.length?[path.length>1?path[path.length-2]:S0.at,st.s]:[],
      tap:done?null:s=>{if(!can)return;if(s===st.s)on=!on;else if(on&&reach(st.b,st.s).includes(s))path.push(s);draw()}}));
    left.textContent=N>1?`Moves left: ${N-path.length}`:"";
    check.disabled=!path.length||(st.stars.length&&path.length<N);undo.disabled=clear.disabled=!path.length};
  const end=n=>{done=true;if(!n)path=[...S0.path];draw();left.remove();acts.remove();
    const from=S0.at,pv=["board",fenOf(S0.b),[from,S0.path[0]],S0.stars];
    record(it,skill,n,.05,"Star hunt with the "+name,{q,a:"See the arrow for the first move.",f:null,w:HOW[it.p],v:pv});feedback(box,n,HOW[it.p])};
  draw();chessFrame(q,holder,[left,acts,box]);
}
/* ---------- puzzles ---------- */
const ASK={check:"Attack the black king! That is called check. It's your move with white.",free:"One black piece has no guard. Take it for free!",mate1:"Checkmate in one move! Trap the king so it can't get away.",fork:"Attack two things at once! Give check and win a big piece.",mate2:"Checkmate in two moves. Start with a check."};
const TITLE={check:"Give check",free:"Take the free piece",mate1:"Checkmate in 1",fork:"Win a piece with a double attack",mate2:"Checkmate in 2"};
function chessQ(it,skill){
  const holder=el("div",{}),box=el("div",{"aria-live":"polite"}),say2=el("p",{class:"soft"});
  const start=boardOf(it.fen);let b=start,li=0,sel=null,mv=null,t=1,done=false,wait=false,opt={},first=null;
  const last=it.line.length-1;
  const good=m=>{const n=play(b,m),sol=it.line[li];
    if(it.kind==="mate1"||(it.kind==="mate2"&&li===2))return isMate(n,false);
    if(it.kind==="fork"&&li===2)return m[1]===sol[1];
    return m[0]===sol[0]&&m[1]===sol[1]};
  const check=btn("Check it",()=>{
    const m=mv;mv=null;sel=null;
    if(good(m)){b=play(b,m);opt={last:m};
      if(li===last)return end(t);
      wait=true;draw();nudge(box,it.kind==="fork"?"Double attack! Watch what black does.":"Good check! Watch where the king goes.");box.className="fb ok";
      setTimeout(()=>{const r=it.line[1];b=play(b,r);li=2;wait=false;opt={last:r};draw();nudge(box,it.kind==="fork"?"Now take the big piece!":"Now finish it. Checkmate!");box.className="fb ok"},1300);return}
    const tip=coach(m);
    if(t===1){t=2;first=PIECE[b[m[0]].toUpperCase()]+(b[m[1]]?" takes "+PIECE[b[m[1]].toUpperCase()]:" move");opt={glow:it.line[li][0],warn:tip.sq};draw();nudge(box,tip.t+" The piece with the red ring can do it.")}
    else end(0)});
  /* say why the wrong move doesn't work */
  function coach(m){
    const n=play(b,m),hit=guards(n,m[1],false).filter(s=>!inCheck(play(n,[s,m[1]]),false));
    if(it.kind==="free"){if(!b[m[1]])return{t:"That move doesn't take anything."};if(hit.length)return{t:"Careful! That one has a guard on the orange square. It would take you back.",sq:hit[0]};return{t:"You can take that, but there is a better one."}}
    if(!inCheck(n,false))return{t:"That move doesn't attack the king yet."};
    if(it.kind==="check"||it.kind==="fork"||(it.kind==="mate2"&&li===0))return hit.length?{t:"That is check, but the piece on the orange square can take you.",sq:hit[0]}:{t:"That is check! But there is an even stronger one."};
    const r=legal(n,false),k=n.indexOf("k"),run=r.find(x=>x[0]===k),tk=r.find(x=>x[1]===m[1]);
    return run?{t:"That is check, but the king can run to the orange square.",sq:run[1]}:tk?{t:"That is check, but the piece on the orange square can take you.",sq:tk[0]}:r[0]?{t:"That is check, but black can block on the orange square.",sq:r[0][1]}:{t:"Look again."};
  }
  const undo=btn("Undo",()=>{mv=null;draw()},"btn alt small"),acts=el("div",{class:"row"},check,undo);
  const draw=()=>{
    const v=mv?play(b,mv):b;
    holder.replaceChildren(drawBoard(v,{...opt,...(mv?{last:mv,glow:null}:{}),sel,dots:sel!=null?legalFrom(b,sel):[],
      tap:done||wait?null:s=>{
        if(mv){mv=null;sel=null}                               // tapping again takes the move back
        if(sel!=null&&legalFrom(b,sel).includes(s)){mv=[sel,s];sel=null}
        else sel=b[s]&&isW(b[s])&&s!==sel?s:null;
        const c=b[s];if(c)say2.textContent=(isW(c)?"This is your ":"This is the black ")+PIECE[c.toUpperCase()]+". "+HOW[c.toUpperCase()];
        draw()}}));
    check.disabled=undo.disabled=!mv;
  };
  const why=()=>{const p=PIECE[start[it.line[0][0]].toUpperCase()];
    return{check:`The ${p} attacks the king. Black has to stop and save the king.`,
      free:`The ${p} takes the ${PIECE[(start[it.line[0][1]]||"p").toUpperCase()]}. Nothing can take back. Always look for pieces with no guard.`,
      mate1:`The ${p} attacks the king. It can't run, block, or take back. That is checkmate!`,
      fork:`The ${p} attacks the king and another piece together. The king must be saved first, so you win the other one.`,
      mate2:`The first check leaves the king almost no place to go. The second one is checkmate.`}[it.kind]};
  const end=n=>{done=true;sel=mv=null;
    if(!n){const m=it.line[li];b=play(b,m);opt={last:m,arrow:m}}
    draw();acts.remove();say2.remove();
    record(it,skill,n,.05,TITLE[it.kind],{q:ASK[it.kind],a:"See the arrow"+(last?" for the first move.":"."),f:first,w:why(),v:["board",it.fen,it.line[0]]});
    feedback(box,n,why())};
  say2.textContent="Tap any piece to learn its name. White pieces are yours.";
  draw();chessFrame(ASK[it.kind],holder,[say2,acts,box]);
}
