-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Aug 12, 2025 at 09:44 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `reactEcom`
--

-- --------------------------------------------------------

--
-- Table structure for table `tokens`
--

CREATE TABLE `tokens` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `token` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tokens`
--

INSERT INTO `tokens` (`id`, `user_id`, `token`) VALUES
(1, 4, 'abd54070916cc609d0089971ae9448095de3b9e014baae6c3a4c8f3c0c11f6ec'),
(2, 4, 'e6fb6c8f451383ca715354ffd803623933c04c44f9a7f582f4feddbb4d634172'),
(3, 5, '1066daefd511a030e7868c1b8a1b6e7f446d50dc2c20a0bc51cddbfbaee9a0ab'),
(4, 8, 'c7aabb38472e1dadacfd9c73f6ee2fefb8622b447d9d60365ddde3f9dbc8d4ec'),
(5, 8, '43fe79689dc946919a8ad4e6bbb762bd33213b5a9b45469145c7bed9a52e4235'),
(6, 8, '9013375a49887f8d8cb4b0ee2e8382eb204b20b1fb3bd82ff057b0133daf4706'),
(7, 8, '186beb1474c7b28d0d1989334854e3ba5a1fca0ef691404cdaa9b3ce8c0bf632'),
(8, 11, '4f231985848895c80b35e1236af57ba118899334d48ef4e61ac17ea157340f7c'),
(9, 12, '8d400d90f31fa2c97902efd782199c61d8254fc2e08a40eeecccec25ed331926');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `full_name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  `role` enum('customer','admin') DEFAULT 'customer'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `full_name`, `email`, `password`, `role`) VALUES
(1, '\"krishna\"', '\"krishna00rads11@gmail.com\"', '$2y$10$sGhWFQmI96Fy/f6/nTpvfuoeazVt5eLdhnwmdJVAqBpMe3zHuKL0m', 'customer'),
(2, '\"krishna\"', '\"krishna@gmail.com', '$2y$10$5LnAHwrojcBHUVwZTwCNWOUpO3OlL0sCbyNDc0jXiQhx182ZmkOwy', 'customer'),
(3, '\"arun\"', '\"arun@gmail.com', '$2y$10$I/0sg0Q.3lqA5F/OMvu7hOWOf3mJuYA6lVjA6h8elwTWNjIdRilhG', 'customer'),
(4, 'girl', 'girl@gmail.com', '$2y$10$uLs/3XUiOaZP7aaf9noVMORtMO34UAR.dxNvlmLyn1RcFAok9YuKK', 'customer'),
(5, 'women', 'women@gmail.com', '$2y$10$m0s99jWQTh65FzpAJ74F/OftT4NAlczjBKxxdc0oVr7xbFLQrDcgm', 'customer'),
(6, 'krishna', 'krishna@gmail.com', '$2y$10$iXy7KWsSQZb0t7O8am1XjeOj66Cjwmxhwm5BRUnhY88etvkn768SC', 'customer'),
(7, 'prakrish', 'prakrish@gmail.com', '$2y$10$eK6PD6rysgmkW2VMQqnlIue.Y3EqMkna4O74GFGrljk7V7gpyww.i', 'customer'),
(8, 'karuna', 'karu@gmail.com', '$2y$10$eChNoxNZV.QapR5lPoqBsuGBzCsYiR6ayrAcaOnZ4THk0dWi/hs6.', 'customer'),
(9, 'karuna', 'karuna@gmai.com', '$2y$10$rE4jEp0E02Q5qJQLehyUj.U5EJipK7EQuVuppZs1TT5fvCgeovqle', 'customer'),
(10, 'pakku', 'pakku@gmai.com', '$2y$10$GQGyqRER1GH/hsq4.11bXu5USozosR2DKZz76hGCvkBXXk0HhCGlq', 'customer'),
(11, 'arun', 'arun@gmail.com', '$2y$10$qsviQmTWtql1l8PMV2B32u9EFkHuLiDATMhl444dLqA978DYDc8bm', 'admin'),
(12, 'kri', 'kri@gmail.com', '$2y$10$LYea2E2Cd7QRORwyqJfBz.ixLLTQb5m/KuTYl35h0JflYhhg0Zhl2', 'customer');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `tokens`
--
ALTER TABLE `tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `token` (`token`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `tokens`
--
ALTER TABLE `tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `tokens`
--
ALTER TABLE `tokens`
  ADD CONSTRAINT `tokens_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
