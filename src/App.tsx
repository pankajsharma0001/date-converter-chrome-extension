import { useState } from "react"
import NepaliDate from "nepali-date-converter"
import { Calendar, ArrowLeftRight, Sun, Moon } from "lucide-react"

type ConversionMode = "BS-AD" | "AD-BS"

const DateConverter = () => {
	const [conversionMode, setConversionMode] = useState<ConversionMode>("BS-AD")
	const [bsYear, setBsYear] = useState(2081)
	const [bsMonth, setBsMonth] = useState(8)
	const [bsDate, setBsDate] = useState(19)
	const [adYear, setAdYear] = useState(new Date().getFullYear())
	const [adMonth, setAdMonth] = useState(new Date().getMonth())
	const [adDay, setAdDay] = useState(new Date().getDate())

	const nepaliMonths = [
		"Baisakh",
		"Jestha",
		"Asar",
		"Shrawan",
		"Bhadra",
		"Aswin",
		"Kartik",
		"Mangsir",
		"Poush",
		"Magh",
		"Falgun",
		"Chaitra"
	]

	const nepaliMonthsNp = [
		"बैशाख",
		"जेष्ठ",
		"आषाढ",
		"श्रावण",
		"भाद्र",
		"आश्विन",
		"कार्तिक",
		"मंसिर",
		"पौष",
		"माघ",
		"फाल्गुण",
		"चैत्र"
	]

	const englishMonths = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	]

	const weekDays = [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	]

	const getADFromBS = (): Date => {
		try {
			const nepaliDate = new NepaliDate(bsYear, bsMonth, bsDate)
			return nepaliDate.toJsDate()
		} catch (error) {
			return new Date()
		}
	}

	const getBSFromAD = (): NepaliDate => {
		try {
			return NepaliDate.fromAD(new Date(adYear, adMonth, adDay))
		} catch (error) {
			return new NepaliDate()
		}
	}

	const convertedADDate = getADFromBS()
	const convertedBSDate = getBSFromAD()

	return (
		<div className="w-[400px] max-h-[600px] overflow-y-auto bg-background relative">
			{/* Decorative background elements */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
				<div className="absolute -bottom-20 -left-20 w-48 h-48 bg-accent/10 rounded-full blur-2xl" />
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-terracotta/5 rounded-full blur-2xl" />
			</div>

			<div className="relative z-10 px-3 py-4">
				{/* Header */}
				<header className="text-center mb-4">
					<div className="inline-flex items-center gap-2 mb-2">
						<div className="p-2 bg-gradient-warm rounded-xl shadow-glow">
							<Calendar className="w-5 h-5 text-primary-foreground" />
						</div>
					</div>
					<h1 className="font-display text-xl font-bold text-foreground mb-1">
						Date Converter
					</h1>
					<p className="text-xs text-muted-foreground font-light">
						<span className="text-gradient font-medium">Bikram Sambat</span>
						<span className="mx-2 text-primary">⇄</span>
						<span className="text-gradient font-medium">Anno Domini</span>
					</p>
				</header>

				{/* Main Card */}
				<div className="mx-auto">
					<div className="bg-card rounded-2xl shadow-medium border border-border/50 overflow-hidden">
						{/* Mode Toggle */}
						<div className="p-1.5 bg-muted/50">
							<div className="flex gap-1.5">
								<ModeButton
									active={conversionMode === "BS-AD"}
									onClick={() => setConversionMode("BS-AD")}
									icon={<Sun className="w-3.5 h-3.5" />}
									label="BS → AD"
									sublabel="विक्रम संवत् to Gregorian"
								/>
								<ModeButton
									active={conversionMode === "AD-BS"}
									onClick={() => setConversionMode("AD-BS")}
									icon={<Moon className="w-3.5 h-3.5" />}
									label="AD → BS"
									sublabel="Gregorian to विक्रम संवत्"
								/>
							</div>
						</div>

						<div className="p-3">
							{/* Input Section */}
							<div className="mb-4">
								<div className="flex items-center gap-1.5 mb-2">
									<div className="w-1.5 h-1.5 rounded-full bg-primary" />
									<h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
										{conversionMode === "BS-AD" ? "Input (BS)" : "Input (AD)"}
									</h2>
								</div>

								{conversionMode === "BS-AD" ? (
									<div className="grid grid-cols-3 gap-2">
										<InputField
											label="Year (वर्ष)"
											type="number"
											value={bsYear}
											onChange={(e) =>
												setBsYear(parseInt(e.target.value) || 2081)
											}
											min={1970}
											max={2100}
										/>
										<div className="space-y-1">
											<label className="block text-[10px] font-medium text-foreground">
												Month (महिना)
											</label>
											<select
												value={bsMonth}
												onChange={(e) => setBsMonth(parseInt(e.target.value))}
												className="w-full px-2 py-1.5 text-xs rounded-lg bg-secondary/50 border border-border text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 appearance-none cursor-pointer"
											>
												{nepaliMonths.map((month, index) => (
													<option
														key={index}
														value={index}
														className="bg-card text-foreground"
													>
														{month} ({nepaliMonthsNp[index]})
													</option>
												))}
											</select>
										</div>
										<InputField
											label="Date (मिति)"
											type="number"
											value={bsDate}
											onChange={(e) => setBsDate(parseInt(e.target.value) || 1)}
											min={1}
											max={32}
										/>
									</div>
								) : (
									<div className="grid grid-cols-3 gap-2">
										<InputField
											label="Year"
											type="number"
											value={adYear}
											onChange={(e) =>
												setAdYear(
													parseInt(e.target.value) || new Date().getFullYear()
												)
											}
											min={1944}
											max={2043}
										/>
										<div className="space-y-1">
											<label className="block text-[10px] font-medium text-foreground">
												Month
											</label>
											<select
												value={adMonth}
												onChange={(e) => setAdMonth(parseInt(e.target.value))}
												className="w-full px-2 py-1.5 text-xs rounded-lg bg-secondary/50 border border-border text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 appearance-none cursor-pointer"
											>
												{englishMonths.map((month, index) => (
													<option
														key={index}
														value={index}
														className="bg-card text-foreground"
													>
														{month}
													</option>
												))}
											</select>
										</div>
										<InputField
											label="Date"
											type="number"
											value={adDay}
											onChange={(e) => setAdDay(parseInt(e.target.value) || 1)}
											min={1}
											max={31}
										/>
									</div>
								)}
							</div>

							{/* Arrow Divider */}
							<div className="flex items-center justify-center my-3">
								<div className="flex-1 h-px bg-linear-to-r from-transparent via-border to-transparent" />
								<button
									onClick={() =>
										setConversionMode(
											conversionMode === "BS-AD" ? "AD-BS" : "BS-AD"
										)
									}
									className="mx-3 p-1.5 bg-primary rounded-full shadow-glow animate-pulse hover:scale-110 transition-transform cursor-pointer"
									aria-label="Switch conversion mode"
								>
									<ArrowLeftRight className="w-4 h-4 text-primary-foreground" />
								</button>
								<div className="flex-1 h-px bg-linear-to-r from-transparent via-border to-transparent" />
							</div>

							{/* Result Section */}
							<div>
								<div className="flex items-center gap-1.5 mb-2">
									<div className="w-1.5 h-1.5 rounded-full bg-accent" />
									<h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
										{conversionMode === "BS-AD" ? "Result (AD)" : "Result (BS)"}
									</h2>
								</div>

								<div className="bg-gradient-subtle rounded-xl border border-border/50 p-3 space-y-2">
									{conversionMode === "BS-AD" ? (
										<>
											<ResultRow
												label="Full Date"
												value={`${weekDays[convertedADDate.getDay()]}, ${
													englishMonths[convertedADDate.getMonth()]
												} ${convertedADDate.getDate()}, ${convertedADDate.getFullYear()}`}
												highlight
											/>
											<ResultRow
												label="Short Format"
												value={`${
													convertedADDate.getMonth() + 1
												}/${convertedADDate.getDate()}/${convertedADDate.getFullYear()}`}
											/>
											<ResultRow
												label="ISO Format"
												value={`${convertedADDate.getFullYear()}-${String(
													convertedADDate.getMonth() + 1
												).padStart(2, "0")}-${String(
													convertedADDate.getDate()
												).padStart(2, "0")}`}
											/>
											<div className="grid grid-cols-2 gap-2 pt-1">
												<StatBox
													label="Day"
													value={String(convertedADDate.getDate())}
												/>
												<StatBox
													label="Weekday"
													value={weekDays[convertedADDate.getDay()].slice(0, 3)}
												/>
											</div>
										</>
									) : (
										<>
											<ResultRow
												label="Full Date (English)"
												value={convertedBSDate.format("ddd, DD MMMM YYYY")}
												highlight
											/>
											<ResultRow
												label="Full Date (Nepali)"
												value={convertedBSDate.format(
													"ddd, DD MMMM YYYY",
													"np"
												)}
											/>
											<ResultRow
												label="Nepali Format"
												value={convertedBSDate.format("YYYY/MM/DD")}
											/>
											<div className="grid grid-cols-2 gap-2 pt-1">
												<StatBox
													label="Year"
													value={String(convertedBSDate.getYear())}
												/>
												<StatBox
													label="Month"
													value={nepaliMonths[convertedBSDate.getMonth()].slice(
														0,
														3
													)}
												/>
											</div>
										</>
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Footer */}
					<p className="text-center text-[10px] text-muted-foreground mt-3">
						Built with ❤️ for the Nepali community
					</p>
				</div>
			</div>
		</div>
	)
}

interface ModeButtonProps {
	active: boolean
	onClick: () => void
	icon: React.ReactNode
	label: string
	sublabel: string
}

const ModeButton = ({
	active,
	onClick,
	icon,
	label,
	sublabel
}: ModeButtonProps) => (
	<button
		onClick={onClick}
		className={`flex-1 flex items-center justify-center gap-2 px-2 py-2 rounded-lg transition-all duration-300 ${
			active
				? "bg-gradient-warm text-primary-foreground shadow-glow"
				: "bg-transparent text-muted-foreground hover:bg-secondary/50"
		}`}
	>
		{icon}
		<div className="text-left">
			<div className="font-semibold text-[10px]">{label}</div>
			<div
				className={`text-[8px] ${
					active ? "text-primary-foreground/80" : "text-muted-foreground"
				}`}
			>
				{sublabel}
			</div>
		</div>
	</button>
)

interface InputFieldProps {
	label: string
	type: string
	value: number
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
	min?: number
	max?: number
}

const InputField = ({
	label,
	type,
	value,
	onChange,
	min,
	max
}: InputFieldProps) => (
	<div className="space-y-1">
		<label className="block text-[10px] font-medium text-foreground">
			{label}
		</label>
		<input
			type={type}
			value={value}
			onChange={onChange}
			min={min}
			max={max}
			className="w-full px-2 py-1.5 text-xs rounded-lg bg-secondary/50 border border-border text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
		/>
	</div>
)

interface ResultRowProps {
	label: string
	value: string
	highlight?: boolean
}

const ResultRow = ({ label, value, highlight }: ResultRowProps) => (
	<div className="flex items-center justify-between gap-1">
		<span className="text-[10px] text-muted-foreground">{label}</span>
		<span
			className={`font-medium text-right ${
				highlight
					? "text-xs text-gradient font-display"
					: "text-[10px] text-foreground"
			}`}
		>
			{value}
		</span>
	</div>
)

interface StatBoxProps {
	label: string
	value: string
}

const StatBox = ({ label, value }: StatBoxProps) => (
	<div className="bg-card rounded-lg p-2 text-center border border-border/50">
		<div className="text-[8px] text-muted-foreground uppercase tracking-wider mb-0.5">
			{label}
		</div>
		<div className="text-base font-display font-bold text-foreground">
			{value}
		</div>
	</div>
)

export default DateConverter
